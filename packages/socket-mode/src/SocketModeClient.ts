import { setTimeout } from 'node:timers/promises';
import {
  type AppsConnectionsOpenResponse,
  addAppMetadata,
  WebAPIHTTPError,
  WebAPIPlatformError,
  WebAPIRequestError,
  WebClient,
  type WebClientOptions,
} from '@slack/web-api';

import { EventEmitter } from 'eventemitter3';
import { type RequestInit, fetch as undiciFetch } from 'undici';

import packageJson from '../package.json';
import {
  SMConnectAbortedError,
  SMSendWhileDisconnectedError,
  SMSendWhileNotReadyError,
  SMWebsocketError,
} from './errors';
import type { HelloMessage } from './HelloMessage';
import log, { type Logger, LogLevel } from './logger';
import { SlackWebSocket, WS_READY_STATES } from './SlackWebSocket';
import type { SocketModeDispatcher, SocketModeOptions } from './SocketModeOptions';
import { UnrecoverableSocketModeStartError } from './UnrecoverableSocketModeStartError';

// Lifecycle events as described in the README
enum State {
  Connecting = 'connecting',
  Connected = 'connected',
  Reconnecting = 'reconnecting',
  Disconnecting = 'disconnecting',
  Disconnected = 'disconnected',
  Authenticated = 'authenticated',
}

/**
 * A Socket Mode Client allows programs to communicate with the
 * [Slack Platform's Events API](https://https://docs.slack.dev/apis/events-api) over WebSocket connections.
 * This object uses the EventEmitter pattern to dispatch incoming events
 * and has a built in send method to acknowledge incoming events over the WebSocket connection.
 */
export class SocketModeClient extends EventEmitter {
  /**
   * Whether this client will automatically reconnect when (not manually) disconnected
   */
  private autoReconnectEnabled: boolean;

  /**
   * This class' logging instance
   */
  private logger: Logger;

  /**
   * The name used to prefix all logging generated from this class
   */
  private static loggerName = 'SocketModeClient';

  /**
   * The HTTP client used to interact with the Slack API
   */
  private webClient: WebClient;

  /**
   * WebClient options we pass to our WebClient instance.
   */
  private webClientOptions: WebClientOptions;

  /**
   * The undici Dispatcher used for WebSocket connections. Also wrapped into a custom fetch for HTTP calls
   * unless `clientOptions.fetch` was provided by the user.
   */
  private dispatcher?: SocketModeDispatcher;

  /** The most recent response from `apps.connections.open`, used to establish the WebSocket URL. */
  private connectionResponse?: AppsConnectionsOpenResponse;

  public websocket?: SlackWebSocket;

  private retiringWebsocket?: SlackWebSocket;

  /**
   * Enables ping-pong detailed logging if true
   */
  private pingPongLoggingEnabled: boolean;

  /**
   * How long to wait for pings from server before timing out
   */
  private serverPingTimeoutMS: number;

  /**
   * How long to wait for pongs from server before timing out
   */
  private clientPingTimeoutMS: number;

  /**
   * Internal count for managing the reconnection state
   */
  private numOfConsecutiveReconnectionFailures = 0;

  private customLoggerProvided = false;

  private connectOperations = new Set<Promise<unknown>>();

  private lifecycle = new AbortController();

  /**
   * Sentinel tracking if user invoked `disconnect()`; for enforcing shutting down of client
   * even if `autoReconnectEnabled` is `true`.
   */
  private get shuttingDown(): boolean {
    return this.lifecycle.signal.aborted;
  }

  public constructor(
    {
      logger = undefined,
      logLevel = undefined,
      autoReconnectEnabled = true,
      pingPongLoggingEnabled = false,
      clientPingTimeout = 5000,
      serverPingTimeout = 30000,
      appToken = '',
      clientOptions = {},
      dispatcher = undefined,
    }: SocketModeOptions = { appToken: '' },
  ) {
    super();
    if (!appToken) {
      throw new Error('Must provide an App-Level Token when initializing a Socket Mode Client');
    }
    this.pingPongLoggingEnabled = pingPongLoggingEnabled;
    this.clientPingTimeoutMS = clientPingTimeout;
    this.serverPingTimeoutMS = serverPingTimeout;
    this.dispatcher = dispatcher;
    // Setup the logger
    if (typeof logger !== 'undefined') {
      this.customLoggerProvided = true;
      this.logger = logger;
      if (typeof logLevel !== 'undefined') {
        this.logger.debug('The logLevel given to Socket Mode was ignored as you also gave logger');
      }
    } else {
      this.logger = log.getLogger(SocketModeClient.loggerName, logLevel ?? LogLevel.INFO, logger);
    }
    this.webClientOptions = clientOptions;
    if (dispatcher && this.webClientOptions.fetch === undefined) {
      this.webClientOptions.fetch = (url, init) => undiciFetch(url, { ...init, dispatcher: dispatcher } as RequestInit);
    }
    if (this.webClientOptions.retryConfig === undefined) {
      // For faster retries of apps.connections.open API calls for reconnecting
      this.webClientOptions.retryConfig = { retries: 100, factor: 1.3 };
    }
    this.webClient = new WebClient('', {
      logger,
      logLevel: this.logger.getLevel(),
      headers: { Authorization: `Bearer ${appToken}` },
      ...this.webClientOptions,
    });
    this.autoReconnectEnabled = autoReconnectEnabled;

    // bind to error, message and close events emitted from the web socket
    this.on('error', (err) => {
      this.logger.error(`WebSocket error! ${err}`);
    });
    this.on('close', async (socket: SlackWebSocket) => {
      // Underlying WebSocket connection was closed, possibly reconnect.
      if (socket === this.retiringWebsocket) this.retiringWebsocket = undefined;
      if (socket !== this.websocket) return;
      if (this.shuttingDown || !this.autoReconnectEnabled) {
        // If reconnect is disabled or user explicitly called `disconnect()`, emit a disconnected state.
        this.emit(State.Disconnected);
        return;
      }
      if (this.connectOperations.size > 0) return;
      try {
        await this.delayReconnectAttempt(() => this.start(), this.lifecycle.signal);
      } catch (error) {
        if (!(error instanceof SMConnectAbortedError)) {
          throw error;
        }
      }
    });
    this.on('ws_message', this.onWebSocketMessage.bind(this));
    this.logger.debug('The Socket Mode client has successfully initialized');
  }

  // PUBLIC METHODS

  /**
   * Start a Socket Mode session app.
   * This method must be called before any messages can be sent or received,
   * or to disconnect the client via the `disconnect` method.
   */
  public async start(): Promise<AppsConnectionsOpenResponse> {
    // python equiv: SocketModeClient.connect
    if (this.shuttingDown) {
      this.lifecycle = new AbortController();
      this.connectOperations = new Set();
    }
    const { signal } = this.lifecycle;
    this.logger.debug('Starting Socket Mode session ...');
    const url = await this.withConnectOperation(this.retrieveWSSURL(signal));
    if (signal.aborted) {
      throw new SMConnectAbortedError();
    }
    const previous = this.websocket;
    // create a socket connection using SlackWebSocket
    this.websocket = new SlackWebSocket({
      url,
      // web socket events relevant to this client will be emitted into the instance of this class
      // see bottom of constructor for where we bind to these events
      client: this,
      logLevel: this.logger.getLevel(),
      logger: this.customLoggerProvided ? this.logger : undefined,
      dispatcher: this.dispatcher,
      clientPingTimeoutMS: this.clientPingTimeoutMS,
      serverPingTimeoutMS: this.serverPingTimeoutMS,
      pingPongLoggingEnabled: this.pingPongLoggingEnabled,
    });
    this.retire(previous);

    // Return a promise that resolves with the connection information
    return new Promise((resolve, reject) => {
      // biome-ignore lint/suspicious/noExplicitAny: untyped connection callback parameters
      let connectedCallback = (_res: any) => {};
      // biome-ignore lint/suspicious/noExplicitAny: untyped connection callback parameters
      let disconnectedCallback = (_err: any) => {};
      connectedCallback = (result) => {
        this.removeListener(State.Disconnected, disconnectedCallback);
        resolve(result);
      };
      disconnectedCallback = (err) => {
        this.removeListener(State.Connected, connectedCallback);
        reject(signal.aborted ? new SMConnectAbortedError() : err);
      };
      this.once(State.Connected, connectedCallback);
      this.once(State.Disconnected, disconnectedCallback);
      this.emit(State.Connecting);
      this.websocket?.connect();
    });
  }

  /**
   * End a Socket Mode session. After this method is called no messages will be sent or received
   * unless you call start() again later.
   */
  public disconnect(): Promise<void> {
    this.lifecycle.abort();
    this.closeRetiringWebsocket();
    this.logger.debug('Manually disconnecting this Socket Mode client');
    this.emit(State.Disconnecting);
    return new Promise((resolve, _reject) => {
      if (!this.websocket) {
        this.emit(State.Disconnected);
        resolve();
      } else {
        // Resolve (or reject) on disconnect
        this.once(State.Disconnected, resolve);
        this.websocket?.disconnect();
      }
    });
  }

  // PRIVATE/PROTECTED METHODS

  private retire(previous: SlackWebSocket | undefined): void {
    if (previous?.isActive()) {
      this.closeRetiringWebsocket();
      this.retiringWebsocket = previous;
    } else if (previous?.readyState !== undefined) {
      previous.disconnect();
    }
  }

  private closeRetiringWebsocket(): void {
    this.retiringWebsocket?.disconnect();
    this.retiringWebsocket = undefined;
  }

  private async openReplacement(reason: string): Promise<void> {
    if (this.connectOperations.size > 0) return;
    this.logger.debug(`Received "disconnect" (${reason}) message - opening a replacement connection.`);
    this.emit(State.Reconnecting);
    try {
      await this.start();
    } catch (error) {
      if (!(error instanceof SMConnectAbortedError)) {
        throw error;
      }
    }
  }

  private async withConnectOperation<T>(work: Promise<T>): Promise<T> {
    this.connectOperations.add(work);
    try {
      return await work;
    } finally {
      this.connectOperations.delete(work);
    }
  }

  /**
   * Initiates a reconnect, taking into account configurable delays and number of reconnect attempts and failures.
   * Accepts a callback to invoke after any calculated delays.
   */
  private async delayReconnectAttempt<T>(cb: () => Promise<T>, signal: AbortSignal): Promise<T> {
    if (signal.aborted) {
      throw new SMConnectAbortedError();
    }
    this.numOfConsecutiveReconnectionFailures += 1;
    const msBeforeRetry = this.clientPingTimeoutMS * this.numOfConsecutiveReconnectionFailures;
    this.logger.debug(`Before trying to reconnect, this client will wait for ${msBeforeRetry} milliseconds`);
    try {
      await this.withConnectOperation(setTimeout(msBeforeRetry, undefined, { signal }));
    } catch (error) {
      if (!signal.aborted) {
        throw error;
      }
    }
    if (signal.aborted) {
      this.logger.debug('Client shutting down, will not attempt reconnect.');
      throw new SMConnectAbortedError();
    }
    this.logger.debug('Continuing with reconnect...');
    this.emit(State.Reconnecting);
    return cb();
  }

  /**
   * Retrieves a new WebSocket URL to connect to.
   */
  private async retrieveWSSURL(signal: AbortSignal): Promise<string> {
    // python equiv: BaseSocketModeClient.issue_new_wss_url
    try {
      this.logger.debug('Going to retrieve a new WSS URL ...');
      const resp = await this.webClient.apps.connections.open({});
      if (!resp.url) {
        const msg = `apps.connections.open did not return a URL! (response: ${resp})`;
        this.logger.error(msg);
        throw new Error(msg);
      }
      this.numOfConsecutiveReconnectionFailures = 0;
      this.connectionResponse = resp;
      this.emit(State.Authenticated, resp);
      return resp.url;
    } catch (error) {
      // TODO: Python catches rate limit errors when interacting with this API: https://github.com/slackapi/python-slack-sdk/blob/main/slack_sdk/socket_mode/client.py#L51
      this.logger.error(`Failed to retrieve a new WSS URL (error: ${error})`);
      let isRecoverable = true;
      if (
        error instanceof WebAPIPlatformError &&
        (Object.values(UnrecoverableSocketModeStartError) as string[]).includes(error.data.error)
      ) {
        isRecoverable = false;
      } else if (error instanceof WebAPIRequestError) {
        isRecoverable = false;
      } else if (error instanceof WebAPIHTTPError) {
        isRecoverable = false;
      }
      if (this.autoReconnectEnabled && isRecoverable) {
        return await this.delayReconnectAttempt(() => this.retrieveWSSURL(signal), signal);
      }
      throw error;
    }
  }

  /**
   * `onmessage` handler for the client's WebSocket.
   * This will parse the payload and dispatch the application-relevant events for each incoming message.
   * Mediates:
   * - raising the State.Connected event (when Slack sends a type:hello message)
   * - disconnecting the underlying socket (when Slack sends a type:disconnect message)
   */
  protected async onWebSocketMessage(
    data: string | ArrayBuffer,
    isBinary: boolean,
    socket?: SlackWebSocket,
  ): Promise<void> {
    if (isBinary) {
      this.logger.debug('Unexpected binary message received, ignoring.');
      return;
    }
    const payload = typeof data === 'string' ? data : new TextDecoder().decode(data);
    // TODO: should we redact things in here?
    this.logger.debug(`Received a message on the WebSocket: ${payload}`);

    // Parse message into slack event
    let event: {
      type: string;
      reason: string;
      // biome-ignore lint/suspicious/noExplicitAny: untyped connection callback parameters
      payload: Record<string, any>;
      envelope_id: string;
      retry_attempt?: number; // type: events_api
      retry_reason?: string; // type: events_api
      accepts_response_payload?: boolean; // type: events_api, slash_commands, interactive
    };

    try {
      event = JSON.parse(payload);
    } catch (parseError) {
      // Prevent application from crashing on a bad message, but log an error to bring attention
      this.logger.debug(`Unable to parse an incoming WebSocket message (will ignore): ${parseError}, ${payload}`);
      return;
    }

    // Slack has finalized the handshake with a hello message; we are good to go.
    if (event.type === 'hello') {
      // Emitted ahead of the connected state, since `start()` resolves on that state and listeners would otherwise
      // miss the handshake details of the first connection.
      this.emit('hello', event as unknown as HelloMessage);
      this.emit(State.Connected, this.connectionResponse);
      return;
    }

    // Slack is recycling the pod handling the connection (or otherwise requires the client to reconnect)
    if (event.type === 'disconnect') {
      if (socket && socket === this.retiringWebsocket) {
        this.closeRetiringWebsocket();
        return;
      }
      if (socket && socket !== this.websocket) return;
      const isRefresh = event.reason === 'warning' || event.reason === 'refresh_requested';
      if (this.autoReconnectEnabled && !this.shuttingDown && isRefresh) {
        await this.openReplacement(event.reason);
      } else {
        this.logger.debug(`Received "${event.type}" (${event.reason}) message - disconnecting.`);
        this.websocket?.disconnect();
      }
      return;
    }

    // Define Ack, a helper method for acknowledging events incoming from Slack
    const ack = async (response: Record<string, unknown>): Promise<void> => {
      if (this.logger.getLevel() === LogLevel.DEBUG) {
        this.logger.debug(
          `Calling ack() - type: ${event.type}, envelope_id: ${event.envelope_id}, data: ${JSON.stringify(response)}`,
        );
      }
      await this.send(event.envelope_id, response, socket);
    };

    // For events_api messages, expose the type of the event
    if (event.type === 'events_api') {
      const innerEvent = event.payload?.event;
      const dispatchedEvent =
        typeof innerEvent?.type === 'string' && innerEvent.type.length > 0 ? innerEvent : event.payload;
      if (typeof dispatchedEvent?.type === 'string' && dispatchedEvent.type.length > 0) {
        this.emit(dispatchedEvent.type, {
          ack,
          envelope_id: event.envelope_id,
          body: event.payload,
          event: dispatchedEvent,
          retry_num: event.retry_attempt,
          retry_reason: event.retry_reason,
          accepts_response_payload: event.accepts_response_payload,
        });
      } else {
        this.logger.debug(`Received an events_api message without an event type (envelope_id: ${event.envelope_id})`);
      }
    } else {
      // Emit just ack and body for all other types of messages
      this.emit(event.type, {
        ack,
        envelope_id: event.envelope_id,
        body: event.payload,
        accepts_response_payload: event.accepts_response_payload,
      });
    }

    // Emitter for all slack events
    // (this can be used in tools like bolt-js)
    this.emit('slack_event', {
      ack,
      envelope_id: event.envelope_id,
      type: event.type,
      body: event.payload,
      retry_num: event.retry_attempt,
      retry_reason: event.retry_reason,
      accepts_response_payload: event.accepts_response_payload,
    });
  }

  /**
   * Method for sending an outgoing message of an arbitrary type over the WebSocket connection.
   * Primarily used to send acknowledgements back to slack for incoming events
   * @param id the envelope id
   * @param body the message body or string text
   */
  private send(id: string, body = {}, socket?: SlackWebSocket): Promise<void> {
    const _body = typeof body === 'string' ? { text: body } : body;
    const message = { envelope_id: id, payload: { ..._body } };

    return new Promise((resolve, reject) => {
      const websocket = socket?.isActive() ? socket : this.websocket;
      const wsState = websocket?.readyState;
      this.logger.debug(
        `send() method was called (WebSocket state: ${wsState ? WS_READY_STATES[wsState] : 'uninitialized'})`,
      );
      if (websocket === undefined) {
        this.logger.error('Failed to send a message as the client is not connected');
        reject(new SMSendWhileDisconnectedError());
      } else if (!websocket.isActive()) {
        this.logger.error('Failed to send a message as the client has no active connection');
        reject(new SMSendWhileNotReadyError());
      } else {
        this.emit('outgoing_message', message);

        const flatMessage = JSON.stringify(message);
        this.logger.debug(`Sending a WebSocket message: ${flatMessage}`);
        websocket.send(flatMessage, (error) => {
          if (error) {
            this.logger.error(`Failed to send a WebSocket message (error: ${error})`);
            return reject(new SMWebsocketError(error));
          }
          return resolve();
        });
      }
    });
  }
}

/* Instrumentation */
addAppMetadata({ name: packageJson.name, version: packageJson.version });

export default SocketModeClient;
