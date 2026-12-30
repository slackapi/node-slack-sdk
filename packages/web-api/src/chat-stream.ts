import type { Logger } from '@slack/logger';
import type { AnyChunk } from '@slack/types';
import type { ChatAppendStreamArguments, ChatStartStreamArguments, ChatStopStreamArguments } from './types/request';
import type { ChatAppendStreamResponse, ChatStartStreamResponse, ChatStopStreamResponse } from './types/response';
import type WebClient from './WebClient';

export interface ChatStreamerOptions {
  /**
   * @description The length of markdown_text to buffer in-memory before calling a method. Increasing this value decreases the number of method calls made for the same amount of text, which is useful to avoid rate limits.
   * @default 256
   */
  buffer_size?: number;
}

export class ChatStreamer {
  private buffer = '';
  /** Text of a failed request. It is sent again with the next request. */
  private unsentText = '';
  /** Settles when all requests made so far are done. Requests are sent one at a time, in the order of the calls. */
  private pendingRequests: Promise<unknown> = Promise.resolve();
  private client: WebClient;
  private logger: Logger;
  private options: Required<ChatStreamerOptions>;
  private state: 'starting' | 'in_progress' | 'completed';
  private streamArgs: ChatStartStreamArguments;
  private streamTs: string | undefined;
  private token: string | undefined;

  /**
   * Instantiate a new chat streamer.
   *
   * @description The "constructor" method creates a unique {@link ChatStreamer} instance that keeps track of one chat stream.
   * @example
   * const client = new WebClient(process.env.SLACK_BOT_TOKEN);
   * const logger = new ConsoleLogger();
   * const args = {
   *   channel: "C0123456789",
   *   thread_ts: "1700000001.123456",
   *   recipient_team_id: "T0123456789",
   *   recipient_user_id: "U0123456789",
   * };
   * const streamer = new ChatStreamer(client, logger, args, { buffer_size: 512 });
   * await streamer.append({
   *   markdown_text: "**hello world!**",
   * });
   * await streamer.stop();
   * @see {@link https://docs.slack.dev/reference/methods/chat.startStream}
   * @see {@link https://docs.slack.dev/reference/methods/chat.appendStream}
   * @see {@link https://docs.slack.dev/reference/methods/chat.stopStream}
   */
  constructor(client: WebClient, logger: Logger, args: ChatStartStreamArguments, options: ChatStreamerOptions) {
    this.client = client;
    this.logger = logger;
    this.options = {
      buffer_size: options.buffer_size ?? 256,
    };
    this.state = 'starting';
    this.streamArgs = args;
    this.token = args.token;
  }

  /**
   * @description The message timestamp of the stream. Returns `undefined` until the first flush
   * (when `chat.startStream` is called).
   * @see {@link https://docs.slack.dev/reference/methods/chat.update}
   */
  get ts(): string | undefined {
    return this.streamTs;
  }

  /**
   * Append to the stream.
   *
   * @description The "append" method appends to the chat stream being used. This method can be called multiple times. After the stream is stopped this method cannot be called.
   * @example
   * const streamer = client.chatStream({
   *   channel: "C0123456789",
   *   thread_ts: "1700000001.123456",
   *   recipient_team_id: "T0123456789",
   *   recipient_user_id: "U0123456789",
   * });
   * await streamer.append({
   *   markdown_text: "**hello wo",
   * });
   * await streamer.append({
   *   markdown_text: "rld!**",
   * });
   * await streamer.stop();
   * @see {@link https://docs.slack.dev/reference/methods/chat.appendStream}
   */
  async append(
    args: Omit<ChatAppendStreamArguments, 'channel' | 'ts'>,
  ): Promise<ChatStartStreamResponse | ChatAppendStreamResponse | null> {
    if (this.state === 'completed') {
      throw new Error(`failed to append stream: stream state is ${this.state}`);
    }
    const { markdown_text, chunks, ...opts } = args;
    if (opts.token) {
      this.token = opts.token;
    }
    if (markdown_text) {
      this.buffer += markdown_text;
    }
    if (this.unsentText.length + this.buffer.length >= this.options.buffer_size || chunks) {
      return await this.flushBuffer({ chunks, ...opts });
    }
    const details = {
      bufferLength: this.buffer.length,
      bufferSize: this.options.buffer_size,
      channel: this.streamArgs.channel,
      recipientTeamId: this.streamArgs.recipient_team_id,
      recipientUserId: this.streamArgs.recipient_user_id,
      threadTs: this.streamArgs.thread_ts,
    };
    this.logger.debug(`ChatStreamer appended to buffer: ${JSON.stringify(details)}`);
    return null;
  }

  /**
   * Stop the stream and finalize the message.
   *
   * @description The "stop" method stops the chat stream being used. This method can be called once to end the stream. Additional "blocks" and "metadata" can be provided.
   *
   * @example
   * const streamer = client.chatStream({
   *   channel: "C0123456789",
   *   thread_ts: "1700000001.123456",
   *   recipient_team_id: "T0123456789",
   *   recipient_user_id: "U0123456789",
   * });
   * await streamer.append({
   *   markdown_text: "**hello world!**",
   * });
   * await streamer.stop();
   * @see {@link https://docs.slack.dev/reference/methods/chat.stopStream}
   */
  async stop(args?: Omit<ChatStopStreamArguments, 'channel' | 'ts'>): Promise<ChatStopStreamResponse> {
    if (this.state === 'completed') {
      throw new Error(`failed to stop stream: stream state is ${this.state}`);
    }
    const { markdown_text, chunks, ...opts } = args ?? {};
    if (opts.token) {
      this.token = opts.token;
    }
    if (markdown_text) {
      this.buffer += markdown_text;
    }
    const token = this.token;
    return await this.sendBuffer('stop', chunks, async (chunksToFlush) => {
      if (!this.streamTs) {
        const response = await this.client.chat.startStream({
          ...this.streamArgs,
          token,
        });
        if (!response.ts) {
          throw new Error('failed to stop stream: stream not started');
        }
        this.streamTs = response.ts;
        this.state = 'in_progress';
      }
      const response = await this.client.chat.stopStream({
        token,
        channel: this.streamArgs.channel,
        ts: this.streamTs,
        chunks: chunksToFlush,
        ...opts,
      });
      this.state = 'completed';
      return response;
    });
  }

  private async flushBuffer(
    args: Omit<ChatStartStreamArguments | ChatAppendStreamArguments, 'channel' | 'ts'>,
  ): Promise<ChatStartStreamResponse | ChatAppendStreamResponse> {
    const { chunks, ...opts } = args ?? {};
    const token = this.token;
    return await this.sendBuffer('append', chunks, async (chunksToFlush) => {
      if (!this.streamTs) {
        const response = await this.client.chat.startStream({
          ...this.streamArgs,
          token,
          chunks: chunksToFlush,
          ...opts,
        });
        this.streamTs = response.ts;
        this.state = 'in_progress';
        return response;
      }
      return await this.client.chat.appendStream({
        token,
        channel: this.streamArgs.channel,
        ts: this.streamTs,
        chunks: chunksToFlush,
        ...opts,
      });
    });
  }

  /**
   * Takes the text out of the buffer and sends it, followed by the chunks, after all earlier requests are done.
   */
  private sendBuffer<T>(
    action: 'append' | 'stop',
    chunks: AnyChunk[] | undefined,
    send: (chunksToFlush: AnyChunk[]) => Promise<T>,
  ): Promise<T> {
    const bufferedText = this.buffer;
    this.buffer = '';
    const request = this.pendingRequests.then(async () => {
      const text = this.unsentText + bufferedText;
      this.unsentText = '';
      if (this.state === 'completed') {
        throw new Error(`failed to ${action} stream: stream state is ${this.state}`);
      }
      const chunksToFlush: AnyChunk[] = [];
      if (text.length > 0) {
        chunksToFlush.push({ type: 'markdown_text', text });
      }
      if (chunks) {
        chunksToFlush.push(...chunks);
      }
      try {
        return await send(chunksToFlush);
      } catch (error) {
        this.unsentText = text;
        throw error;
      }
    });
    this.pendingRequests = request.catch(() => {});
    return request;
  }
}
