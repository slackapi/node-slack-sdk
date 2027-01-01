import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Readable } from 'node:stream';
import { afterEach, beforeEach, describe, it } from 'node:test';
import zlib from 'node:zlib';
import type { ContextActionsBlock } from '@slack/types';
import nock, { type ReplyHeaders } from 'nock';
import sinon from 'sinon';
import {
  ErrorCode,
  SlackError,
  WebAPIFileUploadInvalidArgumentsError,
  WebAPIFileUploadReadFileDataError,
  WebAPIHTTPError,
  WebAPIPlatformError,
  WebAPIRateLimitedError,
  WebAPIRequestError,
} from './errors';
import { buildInvalidFilesUploadParamError } from './file-upload';
import { addAppMetadata } from './instrument';
import { type Logger, LogLevel } from './logger';
import { rapidRetryPolicy } from './retry-policies';
import {
  buildThreadTsWarningMessage,
  type FetchFunction,
  type WebAPICallResult,
  WebClient,
  WebClientEvent,
} from './WebClient';

const token = 'xoxb-faketoken';

describe('WebClient', () => {
  const sandbox = sinon.createSandbox();
  let debugMock: sinon.SinonStub;
  let logger: Logger;
  let client: WebClient;

  beforeEach(() => {
    debugMock = sandbox.stub(console, 'debug');
    logger = {
      debug: sinon.spy(),
      info: sinon.spy(),
      warn: sinon.spy(),
      error: sinon.spy(),
      getLevel: sinon.spy(),
      setLevel: sinon.spy(),
      setName: sinon.spy(),
    };
  });

  afterEach(() => {
    sandbox.restore();
    nock.cleanAll();
  });

  describe('constructor()', () => {
    it('should build a default client given a token', () => {
      const client = new WebClient(token);
      assert.ok(client instanceof WebClient);
      assert.strictEqual(client.token, token);
      assert.strictEqual(client.slackApiUrl, 'https://slack.com/api/');
    });

    it('should build a client without a token', () => {
      const client = new WebClient();
      assert.ok(client instanceof WebClient);
    });

    it('should add a trailing slash to slackApiUrl if missing', () => {
      const client = new WebClient(token, { slackApiUrl: 'https://slack.com/api' });
      assert.strictEqual(client.slackApiUrl, 'https://slack.com/api/');
    });

    it('should preserve trailing slash in slackApiUrl if provided', () => {
      const client = new WebClient(token, { slackApiUrl: 'https://slack.com/api/' });
      assert.strictEqual(client.slackApiUrl, 'https://slack.com/api/');
    });

    it('should handle custom domains and add trailing slash', () => {
      const client = new WebClient(token, { slackApiUrl: 'https://example.com/slack/api' });
      assert.strictEqual(client.slackApiUrl, 'https://example.com/slack/api/');
    });
  });

  describe('Methods superclass', () => {
    it('should succeed when constructing WebClient', () => {
      assert.doesNotThrow(() => {
        new WebClient();
      });
    });

    it('should succeed when constructing a class that extends WebClient', () => {
      assert.doesNotThrow(() => {
        class X extends WebClient {}
        new X();
      });
    });
  });

  describe('has an option to change the log output severity', () => {
    it('outputs a debug log on initialization', () => {
      new WebClient(token, { logLevel: LogLevel.DEBUG });
      const output = debugMock.getCalls()[0].args.join(' ');
      assert.ok(output.length > 0); // should have at least 1 log line, but not asserting since that is an implementation detail
    });
  });

  describe('has a logger option', () => {
    it('sends logs to a logger and not to stdout', () => {
      new WebClient(token, { logLevel: LogLevel.DEBUG, logger });
      assert.strictEqual((logger.debug as sinon.SinonStub).called, true);
      assert.strictEqual(debugMock.getCalls().length, 0);
    });
    it('never modifies the original logger', () => {
      new WebClient(token, { logger });
      // Calling #setName of the given logger is destructive
      assert.strictEqual((logger.setName as sinon.SinonStub).called, false);
    });

    it('should redact incoming webhook URLs in API response bodies in debug logs', async () => {
      const scope = nock('https://slack.com')
        .post('/api/oauth.v2.access')
        .reply(200, {
          ok: true,
          incoming_webhook: {
            channel: '#general',
            channel_id: 'C12345',
            configuration_url: 'https://example.slack.com/services/B12345',
            url: 'https://hooks.slack.com/services/T12345/B12345/secret-webhook-path',
          },
        });
      const client = new WebClient(undefined, { logLevel: LogLevel.DEBUG, logger });
      await client.apiCall('oauth.v2.access', { code: 'test-code' });
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const resultLog = debugCalls.find((call) => call.args[0].includes('http request result'));
      assert.ok(resultLog, 'expected a debug log for the http request result');
      assert.ok(resultLog.args[0].includes('"url":"[[REDACTED]]"'), 'expected webhook url to be redacted');
      assert.ok(!resultLog.args[0].includes('secret-webhook-path'), 'expected raw webhook url to not appear in logs');
      assert.ok(
        resultLog.args[0].includes('https://example.slack.com/services/B12345'),
        'expected non-secret configuration_url to remain in logs',
      );
    });

    it('should redact GovSlack incoming webhook URLs in API response bodies in debug logs', async () => {
      const scope = nock('https://slack-gov.com')
        .post('/api/oauth.v2.access')
        .reply(200, {
          ok: true,
          incoming_webhook: {
            url: 'https://hooks.slack-gov.com/services/T12345/B12345/secret-gov-webhook-path',
          },
        });
      const client = new WebClient(undefined, {
        logLevel: LogLevel.DEBUG,
        logger,
        slackApiUrl: 'https://slack-gov.com/api/',
      });
      await client.apiCall('oauth.v2.access', { code: 'test-code' });
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const resultLog = debugCalls.find((call) => call.args[0].includes('http request result'));
      assert.ok(resultLog, 'expected a debug log for the http request result');
      assert.ok(resultLog.args[0].includes('"url":"[[REDACTED]]"'), 'expected GovSlack webhook url to be redacted');
      assert.ok(
        !resultLog.args[0].includes('secret-gov-webhook-path'),
        'expected raw GovSlack webhook url to not appear in logs',
      );
    });

    it('should redact WebSocket URLs in API response bodies in debug logs', async () => {
      const scope = nock('https://slack.com')
        .post('/api/apps.connections.open')
        .reply(200, { ok: true, url: 'wss://wss-primary.slack.com/link/?ticket=secret-ticket&app_id=A12345' });
      const client = new WebClient(undefined, { logLevel: LogLevel.DEBUG, logger });
      await client.apiCall('apps.connections.open');
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const resultLog = debugCalls.find((call) => call.args[0].includes('http request result'));
      assert.ok(resultLog, 'expected a debug log for the http request result');
      assert.ok(resultLog.args[0].includes('"url":"[[REDACTED]]"'), 'expected websocket url to be redacted');
      assert.ok(!resultLog.args[0].includes('secret-ticket'), 'expected raw websocket ticket to not appear in logs');
    });

    it('should redact webhook URLs in API request bodies in debug logs', async () => {
      const scope = nock('https://slack.com').post('/api/chat.postMessage').reply(200, { ok: true });
      const client = new WebClient(undefined, { logLevel: LogLevel.DEBUG, logger });
      await client.apiCall('chat.postMessage', {
        channel: 'C12345',
        response_url: 'https://hooks.slack.com/actions/T12345/12345/secret-response-path',
      });
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const bodyLog = debugCalls.find((call) => call.args[0].includes('http request body'));
      assert.ok(bodyLog, 'expected a debug log for the http request body');
      assert.ok(bodyLog.args[0].includes('"response_url":"[[REDACTED]]"'), 'expected response_url to be redacted');
      assert.ok(!bodyLog.args[0].includes('secret-response-path'), 'expected raw response_url to not appear in logs');
    });

    it('should redact absolute webhook request URLs in debug logs', async () => {
      const scope = nock('https://hooks.slack.com')
        .post('/actions/T12345/12345/secret-request-path')
        .reply(200, { ok: true });
      const client = new WebClient(undefined, { logLevel: LogLevel.DEBUG, logger });
      await client.apiCall('https://hooks.slack.com/actions/T12345/12345/secret-request-path', { text: 'hello' });
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const urlLog = debugCalls.find((call) => call.args[0].startsWith('http request url'));
      assert.ok(urlLog, 'expected a debug log for the http request url');
      assert.strictEqual(urlLog.args[0], 'http request url: [[REDACTED]]');
      assert.ok(
        debugCalls.every((call) => !call.args.join(' ').includes('secret-request-path')),
        'expected raw webhook request url to not appear in any debug log',
      );
    });

    it('should redact absolute webhook request URLs in rate limit warnings', async () => {
      const scope = nock('https://hooks.slack.com')
        .post('/actions/T12345/12345/secret-rate-limit-path')
        .reply(429, {}, { 'retry-after': '0' });
      const client = new WebClient(undefined, { logger, retryConfig: { retries: 0 } });
      await assert.rejects(
        client.apiCall('https://hooks.slack.com/actions/T12345/12345/secret-rate-limit-path'),
        (err: Error) => !err.message.includes('secret-rate-limit-path'),
      );
      scope.done();

      const warnCalls = (logger.warn as sinon.SinonStub).getCalls();
      assert.ok(
        warnCalls.some((call) => call.args.join(' ').includes('A rate limit was exceeded (url: [[REDACTED]]')),
        'expected the rate limit warning to redact the webhook url',
      );
      assert.ok(
        warnCalls.every((call) => !call.args.join(' ').includes('secret-rate-limit-path')),
        'expected raw webhook request url to not appear in any warning',
      );
    });

    it('should redact absolute webhook request URLs in rate limit errors without a valid retry-after header', async () => {
      const scope = nock('https://hooks.slack.com')
        .post('/actions/T12345/12345/secret-rate-limit-path')
        .reply(429, {}, { 'retry-after': 'notanumber' });
      const client = new WebClient(undefined, { logger });
      await assert.rejects(
        client.apiCall('https://hooks.slack.com/actions/T12345/12345/secret-rate-limit-path'),
        (err: Error) => err.message.includes('url: [[REDACTED]]') && !err.message.includes('secret-rate-limit-path'),
      );
      scope.done();
    });

    it('should redact tokens in API response bodies in debug logs', async () => {
      const scope = nock('https://slack.com')
        .post('/api/oauth.v2.access')
        .reply(200, {
          ok: true,
          access_token: 'xoxb-secret-token',
          token_type: 'bot',
          scope: 'commands,incoming-webhook',
          bot_user_id: 'U0KRQLJ9H',
          app_id: 'A0KRD7HC3',
          expires_in: 43200,
          refresh_token: 'xoxe-secret-token',
          team: {
            name: 'Slack Softball Team',
            id: 'T9TK3CUKW',
          },
          enterprise: {
            name: 'slack-sports',
            id: 'E12345678',
          },
          authed_user: {
            id: 'U1234',
            scope: 'chat:write',
            access_token: 'xoxe.xoxp-secret-token',
            expires_in: 43200,
            refresh_token: 'xoxe-secret-token',
            token_type: 'user',
          },
        });
      const client = new WebClient(undefined, { logLevel: LogLevel.DEBUG, logger });
      await client.apiCall('oauth.v2.access', { code: 'test-code' });
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const resultLog = debugCalls.find((call) => call.args[0].includes('http request result'));
      assert.ok(resultLog, 'expected a debug log for the http request result');
      assert.ok(resultLog.args[0].includes('[[REDACTED]]'), 'expected access_token to be redacted');
      assert.ok(!resultLog.args[0].includes('xoxb-secret-token'), 'expected raw bot token to not appear in logs');
      assert.ok(!resultLog.args[0].includes('xoxe-secret-token'), 'expected raw refresh token to not appear in logs');
      assert.ok(!resultLog.args[0].includes('xoxe.xoxp-secret-token'), 'expected raw user token to not appear in logs');
      assert.ok(!resultLog.args[0].includes('xoxe-secret-token'), 'expected raw user token to not appear in logs');
    });

    it('should redact OAuth secrets in API request bodies in debug logs', async () => {
      const scope = nock('https://slack.com').post('/api/oauth.v2.user.access').reply(200, { ok: true });
      const client = new WebClient(undefined, { logLevel: LogLevel.DEBUG, logger });
      await client.apiCall('oauth.v2.user.access', {
        client_id: '12345.67890',
        client_secret: 'super-secret-client-secret',
        assertion: 'eyJhbGciOiJSUzI1NiJ9.secret-jwt-payload.signature',
        code_verifier: 'secret-pkce-code-verifier',
        code: 'secret-oauth-code',
      });
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const bodyLog = debugCalls.find((call) => call.args[0].includes('http request body'));
      assert.ok(bodyLog, 'expected a debug log for the http request body');
      assert.ok(bodyLog.args[0].includes('12345.67890'), 'expected non-secret client_id to remain in logs');
      assert.ok(bodyLog.args[0].includes('"client_secret":"[[REDACTED]]"'), 'expected client_secret to be redacted');
      assert.ok(bodyLog.args[0].includes('"assertion":"[[REDACTED]]"'), 'expected assertion to be redacted');
      assert.ok(bodyLog.args[0].includes('"code_verifier":"[[REDACTED]]"'), 'expected code_verifier to be redacted');
      assert.ok(bodyLog.args[0].includes('"code":"[[REDACTED]]"'), 'expected code to be redacted');
      assert.ok(
        !bodyLog.args[0].includes('super-secret-client-secret'),
        'expected raw client_secret to not appear in logs',
      );
      assert.ok(
        !bodyLog.args[0].includes('eyJhbGciOiJSUzI1NiJ9.secret-jwt-payload.signature'),
        'expected raw assertion JWT to not appear in logs',
      );
      assert.ok(
        !bodyLog.args[0].includes('secret-pkce-code-verifier'),
        'expected raw code_verifier to not appear in logs',
      );
      assert.ok(!bodyLog.args[0].includes('secret-oauth-code'), 'expected raw code to not appear in logs');
    });

    it('should redact signing_secret in API response bodies in debug logs', async () => {
      const scope = nock('https://slack.com')
        .post('/api/apps.manifest.create')
        .reply(200, {
          ok: true,
          app_id: 'A12345',
          credentials: {
            client_id: '12345.67890',
            client_secret: 'super-secret-client-secret',
            signing_secret: 'super-secret-signing-secret',
          },
        });
      const client = new WebClient(undefined, { logLevel: LogLevel.DEBUG, logger });
      await client.apiCall('apps.manifest.create', { manifest: '{}' });
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const resultLog = debugCalls.find((call) => call.args[0].includes('http request result'));
      assert.ok(resultLog, 'expected a debug log for the http request result');
      assert.ok(resultLog.args[0].includes('12345.67890'), 'expected non-secret client_id to remain in logs');
      assert.ok(
        resultLog.args[0].includes('"signing_secret":"[[REDACTED]]"'),
        'expected signing_secret to be redacted',
      );
      assert.ok(
        !resultLog.args[0].includes('super-secret-signing-secret'),
        'expected raw signing_secret to not appear in logs',
      );
    });

    it('should keep non-string code values readable in debug logs', async () => {
      const scope = nock('https://slack.com').post('/api/chat.postMessage').reply(200, { ok: true });
      const client = new WebClient(undefined, { logLevel: LogLevel.DEBUG, logger });
      await client.apiCall('chat.postMessage', { style: { code: true } });
      scope.done();

      const debugCalls = (logger.debug as sinon.SinonStub).getCalls();
      const bodyLog = debugCalls.find((c) => c.args[0].startsWith('http request body:'));
      assert.ok(bodyLog, 'expected a debug log for the http request body');
      assert.ok(bodyLog.args[0].includes('"code":true'), 'expected boolean code flag to remain in logs');
    });
  });

  describe('has an option to override the timeout value', () => {
    it('should throw error if timeout exceeded', async () => {
      const timeoutOverride = 1; // ms, guaranteed failure

      const slowFetch: FetchFunction = (_input, init) =>
        new Promise((_resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('should have been aborted')), 5000);
          init?.signal?.addEventListener('abort', () => {
            clearTimeout(timer);
            reject(init.signal?.reason);
          });
        });

      const client = new WebClient(undefined, {
        timeout: timeoutOverride,
        retryConfig: { retries: 0 },
        fetch: slowFetch,
      });

      try {
        await client.apiCall('users.list');
        assert.fail('expected error to be thrown');
      } catch (e) {
        assert.ok(e instanceof Error);
      }
    });

    it('should produce a WebAPIRequestError with original when timeout fires', async () => {
      const slowFetch: FetchFunction = (_input, init) =>
        new Promise((_resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('should have been aborted')), 5000);
          init?.signal?.addEventListener('abort', () => {
            clearTimeout(timer);
            reject(init.signal?.reason ?? new DOMException('The operation was aborted.', 'AbortError'));
          });
        });

      const client = new WebClient(undefined, {
        timeout: 1,
        retryConfig: { retries: 0 },
        fetch: slowFetch,
      });

      try {
        await client.apiCall('users.list');
        assert.fail('expected error to be thrown');
      } catch (error) {
        assert.ok(error instanceof WebAPIRequestError);
        assert.ok(error instanceof SlackError);
        assert.strictEqual(error.code, ErrorCode.RequestError);
        assert.ok(error.original instanceof Error);
        assert.strictEqual(error.cause, error.original);
      }
    });
  });

  describe('apiCall()', () => {
    beforeEach(() => {
      client = new WebClient(token, { retryConfig: rapidRetryPolicy });
    });

    describe('when making a successful call', () => {
      let scope: nock.Scope;
      beforeEach(() => {
        scope = nock('https://slack.com')
          .post(/api/)
          .reply(200, {
            ok: true,
            response_metadata: {
              warnings: ['testWarning1', 'testWarning2'],
              messages: [
                '[ERROR] unsupported type: sections [json-pointer:/blocks/0/type]',
                "[WARN] A Content-Type HTTP header was presented but did not declare a charset, such as a 'utf-8'",
              ],
            },
          });
      });

      it('should return results in a Promise', async () => {
        const result = await client.apiCall('method');
        assert(result.ok);
        scope.done();
      });

      it('should send warnings to logs from both response_metadata.warnings & response_metadata.messages', async () => {
        const warnClient = new WebClient(token, { logLevel: LogLevel.WARN, logger });
        await warnClient.apiCall('method');
        assert.strictEqual((logger.warn as sinon.SinonStub).calledThrice, true);
      });

      it('should send response_metadata.messages errors to logs', async () => {
        const errorClient = new WebClient(token, { logLevel: LogLevel.ERROR, logger });
        await errorClient.apiCall('method');
        assert.strictEqual((logger.error as sinon.SinonStub).calledOnce, true);
      });

      type MethodArgs = { method: string; args: Record<string, unknown> };
      const attachmentWarningTestPatterns: MethodArgs[] = [
        { method: 'chat.postMessage', args: { channel: 'C123', attachments: [{ blocks: [] }] } },
        { method: 'chat.postMessage', args: { channel: 'C123', attachments: [{ blocks: [], fallback: '  ' }] } },
      ];
      const textWarningTestPatterns: MethodArgs[] = [
        { method: 'chat.postEphemeral', args: { channel: 'C123', blocks: [] } },
        { method: 'chat.postMessage', args: { channel: 'C123', blocks: [] } },
        { method: 'chat.scheduleMessage', args: { channel: 'C123', post_at: '100000000', blocks: [] } },
      ];
      const warningTestPatterns = textWarningTestPatterns.concat(attachmentWarningTestPatterns);

      const attachPatterns = attachmentWarningTestPatterns.reduce((acc, { method, args }) => {
        const attachmentPatterns = [{ fallback: 'fallback' }].map((attachmentOverrides) => {
          const attachments = (args.attachments as Record<string, unknown>[]).map((attachment) => {
            return Object.assign({}, attachment, attachmentOverrides);
          });
          return { method, args: Object.assign({}, args, { attachments }) };
        });

        return acc.concat(attachmentPatterns);
      }, [] as MethodArgs[]);
      for (const { method, args } of attachPatterns) {
        it(`should not send warning to logs when client executes ${method} without text but with attachment fallback argument`, async () => {
          const warnClient = new WebClient(token, { logLevel: LogLevel.WARN, logger });
          await warnClient.apiCall(method, args);
          assert.strictEqual((logger.warn as sinon.SinonStub).callCount, 3);
        });
      }

      const warningPatterns = warningTestPatterns.reduce((acc, { method, args }) => {
        const textPatterns = [{ text: 'text' }].map((v) => ({ method, args: Object.assign({}, v, args) }));
        return acc.concat(textPatterns);
      }, [] as MethodArgs[]);
      for (const { method, args } of warningPatterns) {
        it(`should not send warning to logs when client executes ${method} with text argument`, async () => {
          const warnClient = new WebClient(token, { logLevel: LogLevel.WARN, logger });
          await warnClient.apiCall(method, args);
          assert.strictEqual((logger.warn as sinon.SinonStub).calledThrice, true);
        });
      }

      const markdownTextPatterns = textWarningTestPatterns.reduce((acc, { method, args }) => {
        const textPatterns = [{ markdown_text: '# example' }].map((v) => ({
          method,
          args: Object.assign({}, v, args),
        }));
        return acc.concat(textPatterns);
      }, [] as MethodArgs[]);
      for (const { method, args } of markdownTextPatterns) {
        it(`should not send warning to logs when client executes ${method} with markdown_text argument`, async () => {
          const warnClient = new WebClient(token, { logLevel: LogLevel.WARN, logger });
          await warnClient.apiCall(method, args);
          assert.strictEqual((logger.warn as sinon.SinonStub).calledThrice, true);
        });
      }

      const textPatterns = textWarningTestPatterns.reduce((acc, { method, args }) => {
        const textPatterns = [{ text: '' }, { text: null }, {}].map((v) => ({
          method,
          args: Object.assign({}, v, args),
        }));
        return acc.concat(textPatterns);
      }, [] as MethodArgs[]);
      for (const { method, args } of textPatterns) {
        it(`should send a text-argument-specific warning to logs when client executes ${method} without text argument(${args.text === '' ? 'empty' : args.text})`, async () => {
          const warnClient = new WebClient(token, { logLevel: LogLevel.WARN, logger });
          await warnClient.apiCall(method, args);
          assert.strictEqual((logger.warn as sinon.SinonStub).callCount, 4);
        });
      }

      const attachWarnPatterns = attachmentWarningTestPatterns.reduce((acc, { method, args }) => {
        const textPatterns = [{ text: '' }, { text: null }, {}].map((v) => ({
          method,
          args: Object.assign({}, v, args),
        }));
        return acc.concat(textPatterns);
      }, [] as MethodArgs[]);
      for (const { method, args } of attachWarnPatterns) {
        it(`should send both text and fallback-argument-specific warning to logs when client executes ${method} without text argument(${args.text === '' ? 'empty' : args.text}) nor without attachment-level fallback argument`, async () => {
          const warnClient = new WebClient(token, { logLevel: LogLevel.WARN, logger });
          await warnClient.apiCall(method, args);
          assert.strictEqual((logger.warn as sinon.SinonStub).callCount, 5);
        });
      }

      const threadTsTestPatterns = [
        { method: 'chat.postEphemeral' },
        { method: 'chat.postMessage' },
        { method: 'chat.scheduleMessage' },
      ];

      const threadPatterns = threadTsTestPatterns.reduce((acc, { method }) => {
        const threadTs = [{ thread_ts: 1503435956.000247, text: 'text' }].map((v) => ({
          method,
          args: v,
        }));
        return acc.concat(threadTs);
      }, [] as MethodArgs[]);
      for (const { method, args } of threadPatterns) {
        it(`should send warning to logs when thread_ts in ${method} arguments is a float`, async () => {
          const warnClient = new WebClient(token, { logLevel: LogLevel.WARN, logger });
          await warnClient.apiCall(method, args);
          // assume no warning about thread_ts has been sent
          let warnedAboutThreadTS = false;

          // for each of the calls made of this method's spy function
          const spyCalls = (logger.warn as sinon.SinonStub).getCalls();
          for (const call of spyCalls) {
            // determine whether it was called with the correct warning as arguments
            if (call.args[0] === buildThreadTsWarningMessage(method)) {
              warnedAboutThreadTS = true;
              break;
            }
          }
          if (!warnedAboutThreadTS) {
            assert.fail(`Expected a warning when thread_ts in ${method} is a float but got none`);
          }
        });
      }

      const threadTsPatterns = threadTsTestPatterns.reduce((acc, { method }) => {
        const threadTs = [{ thread_ts: '1503435956.000247', text: 'text' }].map((v) => ({
          method,
          args: v,
        }));
        return acc.concat(threadTs);
      }, [] as MethodArgs[]);
      for (const { method, args } of threadTsPatterns) {
        it(`should not send warning to logs when thread_ts in ${method} arguments is a string`, async () => {
          const warnClient = new WebClient(token, { logLevel: LogLevel.WARN, logger });
          await warnClient.apiCall(method, args);
          for (const call of (logger.warn as sinon.SinonStub).getCalls()) {
            assert.notStrictEqual(call.args[0], buildThreadTsWarningMessage(method));
          }
        });
      }

      it('warns when user is accessing a deprecated method', async () => {
        const client = new WebClient(token, { logLevel: LogLevel.INFO, logger });
        await client.apiCall('oauth.access', {});

        let warnedAboutDeprecatedMethod = false;
        for (const call of (logger.warn as sinon.SinonStub).getCalls()) {
          if (
            call.args[0] ===
            'oauth.access is deprecated. Please check on https://docs.slack.dev/reference/methods for an alternative.'
          ) {
            warnedAboutDeprecatedMethod = true;
          }
        }
        if (!warnedAboutDeprecatedMethod) {
          assert.fail('Should have logged a warning when a deprecated method is used');
        }
      });
    });

    describe('with OAuth scopes in the response headers', () => {
      it('should expose a scopes and acceptedScopes properties on the result', async () => {
        const scope = nock('https://slack.com').post(/api/).reply(
          200,
          { ok: true },
          {
            'X-OAuth-Scopes': 'files:read, chat:write:bot',
            'X-Accepted-OAuth-Scopes': 'files:read',
          },
        );
        const result = await client.apiCall('method');
        assert.deepStrictEqual(result.response_metadata?.scopes, ['files:read', 'chat:write:bot']);
        assert.deepStrictEqual(result.response_metadata?.acceptedScopes, ['files:read']);
        scope.done();
      });
    });

    describe('when called with bad options', () => {
      it('should reject its Promise with TypeError', async () => {
        const results = await Promise.allSettled([
          // @ts-expect-error: api client should be passed an object
          client.apiCall('method', 4),
          // @ts-expect-error: api client should be passed an object
          client.apiCall('method', 'a string'),
          // @ts-expect-error: api client should be passed an object
          client.apiCall('method', false),
        ]);
        for (const result of results) {
          if (result.status === 'fulfilled') {
            assert.fail('unexpected fulfilled promise when using API client with invalid arguments');
          } else {
            assert.ok(result.reason instanceof TypeError);
          }
        }
      });
    });

    describe('when an API call fails', () => {
      it('should return a Promise which rejects on error', async () => {
        const client = new WebClient(undefined, { retryConfig: { retries: 0 } });

        const scope = nock('https://slack.com').post(/api/).reply(500);

        try {
          await client.apiCall('method');
          assert.fail('expected error to be thrown');
        } catch (error) {
          assert.ok(error instanceof Error);
          scope.done();
        }
      });
    });

    it('should fail with WebAPIPlatformError when the API response has an error', async () => {
      const scope = nock('https://slack.com').post(/api/).reply(200, { ok: false, error: 'bad error' });
      try {
        await client.apiCall('method');
        assert.fail('expected thrown exception');
      } catch (error) {
        assert.ok(error instanceof WebAPIPlatformError);
        assert.ok(error instanceof SlackError);
        assert.strictEqual(error.code, ErrorCode.PlatformError);
        assert.strictEqual(error.data.ok, false);
        assert.strictEqual(error.data.error, 'bad error');
        scope.done();
      }
    });

    it('should fail with WebAPIHTTPError when the API response has an unexpected status', async () => {
      const body = { foo: 'bar' };
      const scope = nock('https://slack.com').post(/api/).reply(500, body);
      const client = new WebClient(token, { retryConfig: { retries: 0 } });
      try {
        await client.apiCall('method');
        assert.fail('expected error to be thrown');
      } catch (error) {
        assert.ok(error instanceof WebAPIHTTPError);
        assert.ok(error instanceof SlackError);
        assert.strictEqual(error.code, ErrorCode.HTTPError);
        assert.strictEqual(error.statusCode, 500);
        assert.ok(error.headers);
        assert.deepStrictEqual(error.body, body);
        scope.done();
      }
    });

    it('should fail with WebAPIHTTPError without following a redirect', async () => {
      const redirectTarget = nock('https://elsewhere.example').get('/').reply(200, { ok: true });
      const scope = nock('https://slack.com')
        .post('/api/method')
        .reply(302, '', { Location: 'https://elsewhere.example/' });
      const client = new WebClient(token, { retryConfig: { retries: 0 } });
      try {
        await client.apiCall('method');
        assert.fail('expected error to be thrown');
      } catch (error) {
        assert.ok(error instanceof WebAPIHTTPError);
        assert.strictEqual(error.statusCode, 302);
        assert.strictEqual(error.headers.location, 'https://elsewhere.example/');
        assert.strictEqual(redirectTarget.isDone(), false);
        scope.done();
      }
    });

    it('should fail with WebAPIRequestError when the API request fails', async () => {
      // One known request error is when the node encounters an ECONNREFUSED. In order to simulate this, rather than
      // using nock, we send the request to a host:port that is not listening.
      const client = new WebClient(token, { slackApiUrl: 'https://localhost:8999/api/', retryConfig: { retries: 0 } });
      try {
        await client.apiCall('method');
        assert.fail('expected error to be thrown');
      } catch (error) {
        assert.ok(error instanceof WebAPIRequestError);
        assert.ok(error instanceof SlackError);
        assert.strictEqual(error.code, ErrorCode.RequestError);
        assert.ok(error.original instanceof Error);
        assert.strictEqual(error.cause, error.original);
      }
    });

    it('should set error.body to the raw string when HTTP error response is not valid JSON', async () => {
      const htmlBody = '<html><body><h1>502 Bad Gateway</h1></body></html>';
      const scope = nock('https://slack.com').post(/api/).reply(502, htmlBody);
      const client = new WebClient(token, { retryConfig: { retries: 0 } });
      try {
        await client.apiCall('method');
        assert.fail('expected error to be thrown');
      } catch (error) {
        assert.ok(error instanceof WebAPIHTTPError);
        assert.strictEqual(error.code, ErrorCode.HTTPError);
        assert.strictEqual(error.statusCode, 502);
        assert.strictEqual(error.body, htmlBody);
      } finally {
        scope.done();
      }
    });

    describe('admin.analytics.getFile GZIP response', () => {
      it('should decompress GZIP response and return file_data array', async () => {
        const fileData = [
          { date: '2024-01-01', user_id: 'U123', messages_posted: 5 },
          { date: '2024-01-01', user_id: 'U456', messages_posted: 10 },
        ];
        const ndjson = fileData.map((d) => JSON.stringify(d)).join('\n');
        const gzipped = zlib.gzipSync(Buffer.from(ndjson));
        const scope = nock('https://slack.com')
          .post('/api/admin.analytics.getFile')
          .reply(200, gzipped, { 'content-type': 'application/gzip' });
        try {
          const client = new WebClient(token, { retryConfig: rapidRetryPolicy });
          const result = await client.apiCall('admin.analytics.getFile', { type: 'member' });
          assert.deepStrictEqual(result.file_data, fileData);
        } finally {
          scope.done();
        }
      });
    });

    it('should properly serialize simple API arguments', async () => {
      const scope = nock('https://slack.com')
        // NOTE: this could create false negatives if the serialization order changes (it shouldn't matter)
        .post(/api/, 'team_id=T12345678&foo=stringval&bar=42&baz=false')
        .reply(200, { ok: true });
      await client.apiCall('method', { foo: 'stringval', bar: 42, baz: false, team_id: 'T12345678' });
      scope.done();
    });

    it('should properly serialize complex API arguments', async () => {
      const scope = nock('https://slack.com')
        // NOTE: this could create false negatives if the serialization order changes (it shouldn't matter)
        .post(
          /api/,
          'arraything=%5B%7B%22foo%22%3A%22stringval%22%2C%22bar%22%3A42%2C%22baz%22%3Afalse%2C%22zup%22%3A%5B%22one%22%2C%22two%22%2C%22three%22%5D%7D%5D&objectthing=%7B%22foo%22%3A7%2C%22hum%22%3Afalse%7D',
        )
        .reply(200, { ok: true });
      await client.apiCall('method', {
        // TODO: include things like quotes and emojis
        arraything: [
          {
            foo: 'stringval',
            bar: 42,
            baz: false,
            zup: ['one', 'two', 'three'],
          },
        ],
        objectthing: {
          foo: 7,
          hum: false,
        },
      });
      scope.done();
    });

    it('should remove undefined or null values from simple API arguments', async () => {
      const scope = nock('https://slack.com').post(/api/, 'something=else').reply(200, { ok: true });
      await client.apiCall('method', {
        something_undefined: undefined,
        something_null: null,
        something: 'else',
      });
      scope.done();
    });

    describe('metadata in the user agent', () => {
      it('should set the user agent to contain package metadata', async () => {
        const scope = nock('https://slack.com', {
          reqheaders: {
            'User-Agent': (value) => {
              // User Agent value is different across platforms.
              // on mac this is: @slack:web-api/7.7.0 node/18.15.0 darwin/23.6.0
              // on windows this is: @slack:web-api/7.7.0 cmd.exe /22.10.0 win32/10.0.20348
              const metadata = parseUserAgentIntoMetadata(value);
              // NOTE: this assert isn't that strong and doesn't say anything about the values. at this time, there
              // isn't a good way to test this without dupicating the logic of the code under test.
              assert.ok('@slack:web-api' in metadata);
              return true;
            },
          },
        })
          .post(/api/)
          .reply(200, { ok: true });
        await client.apiCall('method');
        scope.done();
      });

      it('should set the user agent to contain application metadata', async () => {
        const [name, version] = ['appmedataname', 'appmetadataversion'];
        addAppMetadata({ name, version });
        const scope = nock('https://slack.com', {
          reqheaders: {
            'User-Agent': (value) => {
              const metadata = parseUserAgentIntoMetadata(value);
              assert.strictEqual(metadata[name], version);
              return true;
            },
          },
        })
          .post(/api/)
          .reply(200, { ok: true });
        // NOTE: appMetaData is only evalued on client construction, so we cannot use the client already created
        const client = new WebClient(token, { retryConfig: rapidRetryPolicy });
        await client.apiCall('method');
        scope.done();
      });
    });

    describe('with string response body for some reason', () => {
      it('should try to parse the body', async () => {
        const scope = nock('https://slack.com')
          .post(/api/)
          .reply(200, '{ "ok": true, "response_metadata": { "foo": "bar" } }', {
            'X-OAuth-Scopes': 'files:read, chat:write:bot',
            'X-Accepted-OAuth-Scopes': 'files:read',
          });
        const result = await client.apiCall('method');
        assert.deepStrictEqual(result.response_metadata?.scopes, ['files:read', 'chat:write:bot']);
        assert.deepStrictEqual(result.response_metadata?.acceptedScopes, ['files:read']);
        assert.strictEqual((result.response_metadata as Record<string, unknown>)?.foo, 'bar');
        scope.done();
      });
      it('should work even if the body is not a JSON data', async () => {
        const scope = nock('https://slack.com').post(/api/).reply(200, 'something wrong!', {
          'X-OAuth-Scopes': 'files:read, chat:write:bot',
          'X-Accepted-OAuth-Scopes': 'files:read',
        });
        try {
          await client.apiCall('method');
          assert.fail('expected error to be thrown');
        } catch (err) {
          assert.strictEqual((err as Error).message, 'An API error occurred: something wrong!');
          scope.done();
        }
      });
    });
  });

  describe('apiCall() - without a token', () => {
    it('should make successful api calls', async () => {
      const client = new WebClient(undefined, { retryConfig: rapidRetryPolicy });

      const scope = nock('https://slack.com')
        // NOTE: this could create false negatives if the serialization order changes (it shouldn't matter)
        .post(/api/, 'foo=stringval')
        .reply(200, { ok: true });

      await client.apiCall('method', { foo: 'stringval' });
      scope.done();
    });
  });

  describe('apiCall() - when using static headers', () => {
    it('should include static headers on api request', async () => {
      const client = new WebClient(token, { headers: { 'X-XYZ': 'value' } });
      const scope = nock('https://slack.com', {
        reqheaders: {
          'X-XYZ': 'value',
        },
      })
        .post(/api/)
        .reply(200, { ok: true });
      await client.apiCall('method');
      scope.done();
    });
    it('should override Authorization header if passed as an option to apiCall()', async () => {
      const client = new WebClient(token, { headers: { 'X-XYZ': 'value' } });
      const scope = nock('https://slack.com', {
        reqheaders: {
          'X-XYZ': 'value',
          Authorization: 'Bearer xoxp-superfake',
        },
      })
        .post(/api/)
        .reply(200, { ok: true });
      await client.apiCall('method', { token: 'xoxp-superfake' });
      scope.done();
    });
  });

  describe('apiCall() - default Accept header', () => {
    it('should include Accept: application/json header by default', async () => {
      const scope = nock('https://slack.com', {
        reqheaders: {
          Accept: 'application/json',
        },
      })
        .post(/api/)
        .reply(200, { ok: true });
      await client.apiCall('method');
      scope.done();
    });
    it('should allow overriding Accept header via constructor options', async () => {
      const customClient = new WebClient(token, { headers: { Accept: 'text/plain' } });
      const scope = nock('https://slack.com', {
        reqheaders: {
          Accept: 'text/plain',
        },
      })
        .post(/api/)
        .reply(200, { ok: true });
      await customClient.apiCall('method');
      scope.done();
    });
  });

  describe('named method aliases (facets)', () => {
    beforeEach(() => {
      client = new WebClient(token, { retryConfig: rapidRetryPolicy });
    });
    it('should properly mount methods as functions', async () => {
      // This test doesn't exhaustively check all the method aliases, it just tries a couple.
      // This should be enough since all methods are mounted in the exact same way.
      const scope = nock('https://slack.com')
        .post('/api/chat.postMessage', 'channel=c&text=t')
        .reply(200, { ok: true })
        // Trying this method because it's mounted one layer "deeper"
        .post('/api/team.profile.get')
        .reply(200, { ok: true });
      await Promise.all([client.chat.postMessage({ channel: 'c', text: 't' }), client.team.profile.get()]);
      scope.done();
    });
  });

  describe('paginate()', () => {
    const method = 'conversations.list';
    beforeEach(() => {
      client = new WebClient(token, { retryConfig: rapidRetryPolicy });
    });

    describe('when not given shouldStop predicate', () => {
      it('should return an AsyncIterator', () => {
        const iterator = client.paginate(method);
        assert.ok(iterator[Symbol.asyncIterator]);
      });
      it('can iterate multiple pages', async () => {
        const scope = nock('https://slack.com')
          .post(/api/)
          .reply(200, { ok: true, response_metadata: { next_cursor: 'CURSOR' } })
          .post(/api/, (body) => {
            // NOTE: limit value is compared as a string because nock doesn't properly serialize the param into a number
            return body.limit && body.limit === '200' && body.cursor && body.cursor === 'CURSOR';
          })
          .reply(200, { ok: true });
        const iterator = client.paginate(method);

        // @ts-expect-error TODO: the types do not line up here
        const { value: firstPage, done: firstDone } = await iterator.next();
        assert.ok(firstPage);
        assert.strictEqual(firstDone, false);
        // @ts-expect-error TODO: the types do not line up here
        const { value: secondPage, done: secondDone } = await iterator.next();
        assert.ok(secondPage);
        assert.strictEqual(secondDone, false);
        // @ts-expect-error TODO: the types do not line up here
        const { value: thirdPage, done: thirdDone } = await iterator.next();
        assert.ok(!thirdPage);
        assert.strictEqual(thirdDone, true);

        scope.done();
      });
      it('can iterate multiple pages with limit items per page', async () => {
        const limit = 4;
        const scope = nock('https://slack.com')
          .post(/api/, (body) => {
            // NOTE: limit value is compared as a string because nock doesn't properly serialize the param into a number
            return body.limit && body.limit === limit.toString();
          })
          .reply(200, { ok: true, response_metadata: { next_cursor: 'CURSOR' } })
          .post(/api/, (body) => {
            // NOTE: limit value is compared as a string because nock doesn't properly serialize the param into a number
            return body.limit && body.limit === limit.toString() && body.cursor && body.cursor === 'CURSOR';
          })
          .reply(200, { ok: true });
        const iterator = client.paginate(method, { limit });

        // @ts-expect-error TODO: the types do not line up here
        const { value: firstPage, done: firstDone } = await iterator.next();
        assert.ok(firstPage);
        assert.strictEqual(firstDone, false);
        // @ts-expect-error TODO: the types do not line up here
        const { value: secondPage, done: secondDone } = await iterator.next();
        assert.ok(secondPage);
        assert.strictEqual(secondDone, false);
        // @ts-expect-error TODO: the types do not line up here
        const { value: thirdPage, done: thirdDone } = await iterator.next();
        assert.ok(!thirdPage);
        assert.strictEqual(thirdDone, true);

        scope.done();
      });
      it('can resume iteration from a result with an existing cursor', async () => {
        const cursor = 'PRE_CURSOR';
        const scope = nock('https://slack.com')
          .post(/api/, (body) => {
            return body.cursor && body.cursor === cursor;
          })
          .reply(200, { ok: true, response_metadata: { next_cursor: 'CURSOR' } })
          .post(/api/, (body) => {
            return body.cursor && body.cursor === 'CURSOR';
          })
          .reply(200, { ok: true });
        const iterator = client.paginate(method, { cursor });

        // @ts-expect-error TODO: the types do not line up here
        const { value: firstPage, done: firstDone } = await iterator.next();
        assert.ok(firstPage);
        assert.strictEqual(firstDone, false);
        // @ts-expect-error TODO: the types do not line up here
        const { value: secondPage, done: secondDone } = await iterator.next();
        assert.ok(secondPage);
        assert.strictEqual(secondDone, false);
        // @ts-expect-error TODO: the types do not line up here
        const { value: thirdPage, done: thirdDone } = await iterator.next();
        assert.ok(!thirdPage);
        assert.strictEqual(thirdDone, true);

        scope.done();
      });
    });

    describe('when given shouldStop predicate', () => {
      it('should iterate until the end when shouldStop always returns false', async () => {
        const scope = nock('https://slack.com')
          .post(/api/)
          .reply(200, { ok: true, response_metadata: { next_cursor: 'CURSOR' } })
          .post(/api/, (body) => {
            // NOTE: limit value is compared as a string because nock doesn't properly serialize the param into a number
            return body.limit && body.limit === '200' && body.cursor && body.cursor === 'CURSOR';
          })
          .reply(200, { ok: true });

        const neverStop = sinon.fake.returns(false);
        await client.paginate(method, {}, neverStop);
        assert.strictEqual(neverStop.callCount, 2);

        scope.done();
      });
      it('should only iterate once when shouldStop always returns true', async () => {
        const scope = nock('https://slack.com')
          .post(/api/)
          .reply(200, { ok: true, response_metadata: { next_cursor: 'CURSOR' } });

        const neverStop = sinon.fake.returns(true);
        await client.paginate(method, {}, neverStop);
        assert.strictEqual(neverStop.callCount, 1);

        scope.done();
      });
      it('should iterate twice when shouldStop always returns false then true', async () => {
        const scope = nock('https://slack.com')
          .post(/api/)
          .reply(200, { ok: true, response_metadata: { next_cursor: 'CURSOR_1' } })
          .post(/api/, (body) => {
            return body.cursor && body.cursor === 'CURSOR_1';
          })
          .reply(200, { ok: true, response_metadata: { next_cursor: 'CURSOR_2' } });

        const shouldStop = sinon.stub();
        shouldStop.onCall(0).returns(false);
        shouldStop.onCall(1).returns(true);
        await client.paginate(method, {}, shouldStop);
        assert.strictEqual(shouldStop.callCount, 2);

        scope.done();
      });

      describe('when given a reduce function', () => {
        it('should resolve for the accumulated value', async () => {
          const scope = nock('https://slack.com')
            .post(/api/)
            .reply(200, { ok: true, v: 1, response_metadata: { next_cursor: 'CURSOR' } })
            .post(/api/, (body) => {
              // NOTE: limit value is compared as a string because nock doesn't properly serialize the param into a number
              return body.limit && body.limit === '200' && body.cursor && body.cursor === 'CURSOR';
            })
            .reply(200, { ok: true, v: 2 });

          const sum = await client.paginate(
            method,
            {},
            () => false,
            (acc, page) => {
              const p = page as WebAPICallResult & { v: number };
              if (acc === undefined) {
                // biome-ignore lint/style/noParameterAssign: TODO: dont reassign params
                acc = 0;
              }
              if (p.v && typeof p.v === 'number') {
                // biome-ignore lint/style/noParameterAssign: TODO: dont reassign params
                acc += p.v;
              }
              return acc;
            },
          );
          assert.strictEqual(sum, 3);

          scope.done();
        });
      });
    });
  });

  describe('has option to change slackApiUrl', () => {
    it('should send requests to an alternative URL', async () => {
      const alternativeUrl = 'http://12.34.56.78/api/';
      nock(alternativeUrl)
        .post(/api\/method/)
        .reply(200, { ok: true });
      const client = new WebClient(token, { slackApiUrl: alternativeUrl });
      await client.apiCall('method');
    });

    it('should send requests to an absolute URL as default', async () => {
      nock('http://12.34.56.78/').post('/api/method').reply(200, { ok: true });
      const client = new WebClient(token);
      await client.apiCall('http://12.34.56.78/api/method');
    });

    it('should send requests to the absolute URL if absolute is allowed', async () => {
      nock('https://example.com/').post('/api/method').reply(200, { ok: true });
      const client = new WebClient(token, { allowAbsoluteUrls: true });
      await client.apiCall('https://example.com/api/method');
    });

    it('should send requests to the default URL if absolute not allowed', async () => {
      nock('https://slack.com/').post('/api/https://example.com/api/method').reply(200, { ok: true });
      const client = new WebClient(token, { allowAbsoluteUrls: false });
      await client.apiCall('https://example.com/api/method');
    });

    it('should add a trailing slash to slackApiUrl if missing', async () => {
      const alternativeUrl = 'http://12.34.56.78/api'; // No trailing slash here
      nock(alternativeUrl)
        .post(/api\/method/)
        .reply(200, { ok: true });
      const client = new WebClient(token, { slackApiUrl: alternativeUrl });
      await client.apiCall('method');
    });
  });

  describe('has an option to set request concurrency', () => {
    // TODO: factor out common logic into test helpers
    const responseDelay = 500; // ms
    let testStart: number;
    let scope: nock.Scope;

    beforeEach(() => {
      testStart = Date.now();
      scope = nock('https://slack.com')
        .persist()
        .post(/api/)
        .delay(responseDelay)
        .reply((_uri, _requestBody) => {
          // NOTE: the assumption is that this function gets called right away when the request body is available,
          // not after the delay
          const diff = Date.now() - testStart;
          return [200, JSON.stringify({ ok: true, diff })];
        });
    });

    afterEach(() => {
      scope.persist(false);
    });

    it('should have a default conncurrency of 100', async () => {
      const client = new WebClient(token);
      const requests = [];
      for (let i = 0; i < 101; i++) {
        requests.push(client.apiCall(`${i}`));
      }
      const responses = (await Promise.all(requests)) as (WebAPICallResult & { diff: number })[];
      // verify all responses are present
      assert.strictEqual(responses.length, 101);

      // verify that maxRequestConcurrency requests were all sent concurrently
      const concurrentResponses = responses.slice(0, 100); // the first 100 responses
      for (const r of concurrentResponses) {
        assert.ok(r.diff < responseDelay);
      }

      // verify that any requests after maxRequestConcurrency were delayed by the responseDelay
      const queuedResponses = responses.slice(100);
      const maxConcurrentDiff = Math.max(...concurrentResponses.map((r) => r.diff));
      for (const r of queuedResponses) {
        // Queued request must have been dispatched AFTER all concurrent requests
        assert.ok(r.diff > maxConcurrentDiff);
        // Queued request must have waited at least one full responseDelay cycle
        assert.ok(r.diff >= responseDelay);
      }
    });

    it('should allow concurrency to be set', async () => {
      const client = new WebClient(token, { maxRequestConcurrency: 1 });
      const requests = [client.apiCall('1'), client.apiCall('2')];
      const responses = (await Promise.all(requests)) as (WebAPICallResult & { diff: number })[];
      // verify all responses are present
      assert.strictEqual(responses.length, 2);

      // verify that maxRequestConcurrency requets were all sent concurrently
      const concurrentResponses = responses.slice(0, 1); // the first response
      for (const r of concurrentResponses) assert.ok(r.diff < responseDelay);

      // verify that any requests after maxRequestConcurrency were delayed by the responseDelay
      const queuedResponses = responses.slice(1); // the second response
      const maxConcurrentDiff = Math.max(...concurrentResponses.map((r) => r.diff));
      for (const r of queuedResponses) {
        assert.ok(r.diff > maxConcurrentDiff);
        assert.ok(r.diff >= responseDelay);
      }
    });
  });

  describe('has an option to set the retry policy ', () => {
    it('retries a request which fails to get a response', async () => {
      const scope = nock('https://slack.com')
        .post(/api/)
        .replyWithError('could be a ECONNREFUSED, ENOTFOUND, ETIMEDOUT, ECONNRESET')
        .post(/api/)
        .reply(200, { ok: true });
      const client = new WebClient(token, { retryConfig: rapidRetryPolicy });
      const resp = await client.apiCall('method');
      assert.strictEqual(resp.ok, true);
      scope.done();
    });
    it('retries a request whose response has a status code that is not 200 nor 429 (rate limited)', async () => {
      const scope = nock('https://slack.com').post(/api/).reply(500).post(/api/).reply(200, { ok: true });
      const client = new WebClient(token, { retryConfig: rapidRetryPolicy });
      const resp = await client.apiCall('method');
      assert.strictEqual(resp.ok, true);
      scope.done();
    });
    it('retries a request whose response body is interrupted', async () => {
      let attempts = 0;
      const flakyFetch: FetchFunction = async () => {
        attempts += 1;
        return attempts === 1 ? responseInterruptedMidBody() : new Response(JSON.stringify({ ok: true }));
      };
      const client = new WebClient(token, { fetch: flakyFetch, retryConfig: rapidRetryPolicy });
      const resp = await client.apiCall('method');
      assert.strictEqual(resp.ok, true);
      assert.strictEqual(attempts, 2);
    });
    it('retries a request whose gzip response body is interrupted', async () => {
      const fileData = [{ date: '2024-01-01', user_id: 'U123', messages_posted: 5 }];
      const gzipped = zlib.gzipSync(Buffer.from(JSON.stringify(fileData[0])));
      let attempts = 0;
      const flakyFetch: FetchFunction = async () => {
        attempts += 1;
        return attempts === 1
          ? responseInterruptedMidBody('application/gzip')
          : new Response(gzipped, { headers: { 'content-type': 'application/gzip' } });
      };
      const client = new WebClient(token, { fetch: flakyFetch, retryConfig: rapidRetryPolicy });
      const resp = await client.apiCall('admin.analytics.getFile', { type: 'member' });
      assert.deepStrictEqual(resp.file_data, fileData);
      assert.strictEqual(attempts, 2);
    });
    it('does not retry a request whose response body is not JSON', async () => {
      const scope = nock('https://slack.com').post('/api/admin.analytics.getFile').reply(200, 'not json');
      const client = new WebClient(token, { retryConfig: rapidRetryPolicy });
      try {
        await client.apiCall('admin.analytics.getFile', { type: 'member' });
        assert.fail('expected error to be thrown');
      } catch (error) {
        assert.ok(error instanceof WebAPIPlatformError);
        assert.strictEqual(error.data.error, 'not json');
      }
      scope.done();
    });
    it('should produce a WebAPIRequestError with original when the response body is interrupted', async () => {
      const client = new WebClient(token, {
        fetch: async () => responseInterruptedMidBody(),
        retryConfig: { retries: 0 },
      });
      try {
        await client.apiCall('method');
        assert.fail('expected error to be thrown');
      } catch (error) {
        assert.ok(error instanceof WebAPIRequestError);
        assert.strictEqual(error.code, ErrorCode.RequestError);
        assert.ok(error.original instanceof TypeError);
        assert.strictEqual(error.original.message, 'terminated');
        assert.strictEqual(error.cause, error.original);
      }
    });
  });

  describe('has rate limit handling', () => {
    describe('when configured to reject rate-limited calls', () => {
      beforeEach(() => {
        client = new WebClient(token, { rejectRateLimitedCalls: true });
      });

      it('should reject with a WebAPIRateLimitedError when a request fails due to rate-limiting', async () => {
        const retryAfter = 5;
        const scope = nock('https://slack.com')
          .post(/api/)
          .reply(429, '', { 'retry-after': String(retryAfter) });
        try {
          await client.apiCall('method');
          assert.fail('expected error to be thrown');
        } catch (error) {
          assert.ok(error instanceof WebAPIRateLimitedError);
          assert.ok(error instanceof SlackError);
          assert.strictEqual(error.code, ErrorCode.RateLimitedError);
          assert.strictEqual(error.retryAfter, retryAfter);
          assert.strictEqual(error.name, 'WebAPIRateLimitedError');
          assert.ok(error.message.includes(String(retryAfter)), 'message includes retry-after seconds');
          scope.done();
        }
      });

      it('should emit a rate_limited event on the client', async () => {
        const spy = sinon.spy();
        const scope = nock('https://slack.com')
          .post(/api/)
          .reply(429, {}, { 'retry-after': String(0) });
        const client = new WebClient(token, { rejectRateLimitedCalls: true });
        client.on(WebClientEvent.RATE_LIMITED, spy);
        try {
          await client.apiCall('method', { foo: 'bar' });
          assert.fail('expected error to be thrown');
        } catch (_err) {
          assert(spy.calledOnceWith(0, sinon.match({ url: 'https://slack.com/api/method', body: { foo: 'bar' } })));
          scope.done();
        }
      });
    });

    it('should automatically retry the request after the specified timeout', async () => {
      const retryAfter = 1;
      const scope = nock('https://slack.com')
        .post(/api/)
        .reply(429, '', { 'retry-after': String(retryAfter) })
        .post(/api/)
        .reply(200, { ok: true });
      const client = new WebClient(token, { retryConfig: rapidRetryPolicy });
      const startTime = Date.now();
      await client.apiCall('method');
      const diff = Date.now() - startTime;
      assert.ok(diff >= retryAfter * 1000, 'elapsed time is at least a second');
      scope.done();
    });

    it('should include retryAfter metadata if the response has retry info', async () => {
      const scope = nock('https://slack.com')
        .post(/api/)
        .reply(200, { ok: true }, { 'retry-after': String(100) });
      const client = new WebClient(token);
      const data = await client.apiCall('method');
      assert(data.response_metadata?.retryAfter === 100);
      scope.done();
    });

    it('should pause the remaining requests in queue', async () => {
      const startTime = Date.now();
      const retryAfter = 1;
      const scope = nock('https://slack.com')
        .post(/api/)
        .reply(429, '', { 'retry-after': String(retryAfter) })
        .post(/api/)
        .reply(200, (_uri, _requestBody) => JSON.stringify({ ok: true, diff: Date.now() - startTime }))
        .post(/api/)
        .reply(200, (_uri, _requestBody) => JSON.stringify({ ok: true, diff: Date.now() - startTime }));
      const client = new WebClient(token, { retryConfig: rapidRetryPolicy, maxRequestConcurrency: 1 });
      const firstCall = client.apiCall('method');
      const secondCall = client.apiCall('method');
      const [firstResult, secondResult] = (await Promise.all([firstCall, secondCall])) as (WebAPICallResult & {
        diff: number;
      })[];
      assert.ok(firstResult.diff >= retryAfter * 1000);
      assert.ok(secondResult.diff >= retryAfter * 1000);
      scope.done();
    });

    it('should emit a rate_limited event on the client', async () => {
      const spy = sinon.spy();
      const scope = nock('https://slack.com')
        .post(/api/)
        .reply(429, {}, { 'retry-after': String(0) });
      const client = new WebClient(token, { retryConfig: { retries: 0 } });
      client.on(WebClientEvent.RATE_LIMITED, spy);
      try {
        await client.apiCall('method', { foo: 'bar' });
        assert.fail('expected error to be thrown');
      } catch (_err) {
        assert(spy.calledOnceWith(0, sinon.match({ url: 'https://slack.com/api/method', body: { foo: 'bar' } })));
        scope.done();
      }
    });
  });

  describe('custom fetch', () => {
    it('should use a custom fetch function when provided via constructor', async () => {
      let fetchCalled = false;
      const customFetch: FetchFunction = async () => {
        fetchCalled = true;
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      };
      const client = new WebClient(token, { fetch: customFetch, retryConfig: { retries: 0 } });
      await client.apiCall('method');
      assert.ok(fetchCalled);
    });

    it('should call the fetch function without the WebClient as its `this`', async () => {
      let receivedThis: unknown = 'not called';
      const strictFetch = async function (this: unknown): Promise<Response> {
        receivedThis = this;
        if (this !== undefined && this !== globalThis) throw new TypeError('Illegal invocation');
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      };
      const client = new WebClient(token, { fetch: strictFetch as FetchFunction, retryConfig: { retries: 0 } });
      await client.apiCall('method');
      assert.ok(receivedThis === undefined || receivedThis === globalThis);
    });
  });

  describe('readable stream arguments', () => {
    it('should send a readable stream as a multipart file part', async () => {
      let sentBody: unknown;
      const customFetch: FetchFunction = async (_url, init) => {
        sentBody = init?.body;
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      };
      const client = new WebClient(token, { fetch: customFetch, retryConfig: { retries: 0 } });
      await client.users.setPhoto({ image: fs.createReadStream('./test/fixtures/test-png.png') });

      assert.ok(sentBody instanceof FormData, 'stream arguments must be sent as multipart/form-data');
      const part = sentBody.get('image');
      assert.ok(part instanceof Blob, 'stream argument must be sent as a file part');
      assert.equal((part as File).name, 'test-png.png');
      assert.deepEqual(Buffer.from(await part.arrayBuffer()), fs.readFileSync('./test/fixtures/test-png.png'));
    });
  });

  it('should throw an error if the response has no retry info', async () => {
    const emptyHeaders: ReplyHeaders & { 'retry-after'?: never } = {}; // Ensure that 'retry-after' is not in the headers
    const scope = nock('https://slack.com').post(/api/).reply(429, {}, emptyHeaders);
    const client = new WebClient(token);
    try {
      await client.apiCall('method');
      assert.fail('expected error to be thrown');
    } catch (err) {
      assert.ok(err instanceof Error);
    } finally {
      scope.done();
    }
  });

  it('should throw an error if the response has an invalid retry-after header', async () => {
    const scope = nock('https://slack.com').post(/api/).reply(429, {}, { 'retry-after': 'notanumber' });
    const client = new WebClient(token);
    try {
      await client.apiCall('method');
      assert.fail('expected error to be thrown');
    } catch (err) {
      assert.ok(err instanceof Error);
      assert.ok(
        (err as Error).message.includes('retry-after header: notanumber'),
        'Raw retry-after header value included in error',
      );
      scope.done();
    }
  });

  describe('apps.event.authorizations.list API', () => {
    it('should not send the token in the body if token is passed as a method argument', async () => {
      const client = new WebClient();
      const scope = nock('https://slack.com')
        .post(/api/)
        .reply(200, (_uri, body) => {
          assert.ok(!(body as string).includes(token));
          console.log('body is', body);
          return { ok: true };
        });
      await client.apps.event.authorizations.list({
        token,
        event_context: 'foo',
      });
      scope.done();
    });
    it('should not send the token in the body if token passed as client constructor', async () => {
      const client = new WebClient(token);
      const scope = nock('https://slack.com')
        .post(/api/)
        .reply(200, (_uri, body) => {
          assert.ok(!(body as string).includes(token));
          return { ok: true };
        });
      await client.apps.event.authorizations.list({ event_context: 'foo' });
      scope.done();
    });
  });

  describe('chatStream', () => {
    it('streams a short message', async () => {
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream', {
          channel: 'C0123456789',
          thread_ts: '123.000',
          recipient_team_id: 'T0123456789',
          recipient_user_id: 'U0123456789',
        })
        .reply(200, {
          ok: true,
          ts: '123.123',
        })
        .post('/api/chat.stopStream', {
          channel: 'C0123456789',
          ts: '123.123',
          chunks: JSON.stringify([{ type: 'markdown_text', text: 'nice!' }]),
        })
        .reply(200, {
          ok: true,
        });
      const streamer = client.chatStream({
        channel: 'C0123456789',
        thread_ts: '123.000',
        recipient_team_id: 'T0123456789',
        recipient_user_id: 'U0123456789',
      });
      await streamer.append({
        markdown_text: 'nice!',
      });
      await streamer.stop();
      scope.done();
    });

    it('ts is undefined before flush and set after', async () => {
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream')
        .reply(200, {
          ok: true,
          ts: '123.123',
        })
        .post('/api/chat.stopStream')
        .reply(200, {
          ok: true,
        });
      const streamer = client.chatStream({
        buffer_size: 5,
        channel: 'C0123456789',
        thread_ts: '123.000',
        recipient_team_id: 'T0123456789',
        recipient_user_id: 'U0123456789',
      });
      assert.strictEqual(streamer.ts, undefined);

      await streamer.append({ markdown_text: 'hello!' });
      assert.strictEqual(streamer.ts, '123.123');

      await streamer.stop();
      assert.strictEqual(streamer.ts, '123.123');
      scope.done();
    });

    it('streams a long message', async () => {
      const contextActionsBlock: ContextActionsBlock = {
        type: 'context_actions',
        elements: [
          {
            type: 'feedback_buttons',
            positive_button: {
              text: {
                type: 'plain_text',
                text: 'good',
              },
              value: '+1',
            },
            negative_button: {
              text: {
                type: 'plain_text',
                text: 'bad',
              },
              value: '-1',
            },
          },
          {
            type: 'icon_button',
            icon: 'trash',
            text: {
              type: 'plain_text',
              text: 'delete',
            },
          },
        ],
      };
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream', {
          channel: 'C0123456789',
          chunks: JSON.stringify([{ type: 'markdown_text', text: '**this messag' }]),
          recipient_team_id: 'T0123456789',
          recipient_user_id: 'U0123456789',
          thread_ts: '123.000',
        })
        .reply(200, {
          ok: true,
          ts: '123.123',
        })
        .post('/api/chat.appendStream', {
          channel: 'C0123456789',
          chunks: JSON.stringify([{ type: 'markdown_text', text: 'e is bold!' }]),
          token: 'xoxb-updated-1',
          ts: '123.123',
        })
        .reply(200, {
          ok: true,
        })
        .post('/api/chat.stopStream', {
          blocks: JSON.stringify([contextActionsBlock]),
          channel: 'C0123456789',
          chunks: JSON.stringify([{ type: 'markdown_text', text: '**' }]),
          token: 'xoxb-updated-2',
          ts: '123.123',
        })
        .reply(200, {
          ok: true,
        });
      const streamer = client.chatStream({
        buffer_size: 5,
        channel: 'C0123456789',
        recipient_team_id: 'T0123456789',
        recipient_user_id: 'U0123456789',
        thread_ts: '123.000',
      });
      await streamer.append({
        markdown_text: '**this messag',
      });
      await streamer.append({
        markdown_text: 'e is',
        token: 'xoxb-updated-1',
      });
      await streamer.append({
        markdown_text: ' bold!',
      });
      await streamer.append({
        markdown_text: '*',
      });
      await streamer.stop({
        blocks: [contextActionsBlock],
        markdown_text: '*',
        token: 'xoxb-updated-2',
      });
      scope.done();
    });

    it('errors when appending to an unstarted stream', async () => {
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream', {
          channel: 'U0123456789',
          thread_ts: '123.000',
        })
        .reply(200, {
          ok: true,
          ts: undefined,
        });
      const streamer = client.chatStream({
        channel: 'U0123456789',
        thread_ts: '123.000',
      });
      try {
        await streamer.stop();
        assert.fail();
      } catch (error) {
        assert.strictEqual((error as Error).message, 'failed to stop stream: stream not started');
      }
      scope.done();
    });

    it('errors when appending to a completed stream', async () => {
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream', {
          channel: 'C0123456789',
          thread_ts: '123.000',
          recipient_team_id: 'T0123456789',
          recipient_user_id: 'U0123456789',
        })
        .reply(200, {
          ok: true,
          ts: '123.123',
        })
        .post('/api/chat.stopStream', {
          channel: 'C0123456789',
          ts: '123.123',
          chunks: JSON.stringify([{ type: 'markdown_text', text: 'nice!' }]),
        })
        .reply(200, {
          ok: true,
        });
      const streamer = client.chatStream({
        channel: 'C0123456789',
        thread_ts: '123.000',
        recipient_team_id: 'T0123456789',
        recipient_user_id: 'U0123456789',
      });
      await streamer.append({
        markdown_text: 'nice!',
      });
      await streamer.stop();
      try {
        await streamer.append({ markdown_text: 'more...' });
        assert.fail();
      } catch (error) {
        assert.strictEqual((error as Error).message, 'failed to append stream: stream state is completed');
      }
      try {
        await streamer.stop();
        assert.fail();
      } catch (error) {
        assert.strictEqual((error as Error).message, 'failed to stop stream: stream state is completed');
      }
      scope.done();
    });
    it('sends the token given to chatStream with every request', async () => {
      const authorizations: string[] = [];
      const scope = nock('https://slack.com')
        .matchHeader('authorization', (value) => {
          authorizations.push(value);
          return true;
        })
        .post('/api/chat.startStream')
        .reply(200, { ok: true, ts: '123.123' })
        .post('/api/chat.appendStream')
        .reply(200, { ok: true })
        .post('/api/chat.stopStream')
        .reply(200, { ok: true });
      const streamer = new WebClient(token).chatStream({
        token: 'xoxb-stream',
        buffer_size: 1,
        channel: 'C0123456789',
        thread_ts: '123.000',
      });
      await streamer.append({ markdown_text: 'hello' });
      await streamer.append({ markdown_text: 'world' });
      await streamer.stop();
      assert.deepStrictEqual([...new Set(authorizations)], ['Bearer xoxb-stream']);
      scope.done();
    });
    it('flushes chunks without buffered markdown_text', async () => {
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream', {
          channel: 'C0123456789',
          thread_ts: '123.000',
          chunks: JSON.stringify([{ type: 'markdown_text', text: 'chunk content' }]),
        })
        .reply(200, {
          ok: true,
          ts: '123.123',
        })
        .post('/api/chat.stopStream', {
          channel: 'C0123456789',
          ts: '123.123',
          chunks: JSON.stringify([]),
        })
        .reply(200, {
          ok: true,
        });
      const streamer = client.chatStream({
        channel: 'C0123456789',
        thread_ts: '123.000',
      });
      // append only chunks, no markdown_text
      await streamer.append({
        chunks: [{ type: 'markdown_text', text: 'chunk content' }],
      });
      await streamer.stop();
      scope.done();
    });
    it('flushes both buffered markdown_text and chunks together', async () => {
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream', {
          channel: 'C0123456789',
          thread_ts: '123.000',
          chunks: JSON.stringify([
            { type: 'markdown_text', text: 'buffered text' },
            { type: 'markdown_text', text: 'chunk content' },
          ]),
        })
        .reply(200, {
          ok: true,
          ts: '123.123',
        })
        .post('/api/chat.stopStream', {
          channel: 'C0123456789',
          ts: '123.123',
          chunks: JSON.stringify([]),
        })
        .reply(200, {
          ok: true,
        });
      const streamer = client.chatStream({
        channel: 'C0123456789',
        thread_ts: '123.000',
        buffer_size: 256,
      });
      await streamer.append({
        markdown_text: 'buffered text',
      });
      await streamer.append({
        chunks: [{ type: 'markdown_text', text: 'chunk content' }],
      });
      await streamer.stop();
      scope.done();
    });
    it('stops stream with chunks argument', async () => {
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream', {
          channel: 'C0123456789',
          thread_ts: '123.000',
        })
        .reply(200, {
          ok: true,
          ts: '123.123',
        })
        .post('/api/chat.stopStream', {
          channel: 'C0123456789',
          ts: '123.123',
          chunks: JSON.stringify([{ type: 'markdown_text', text: 'stop chunk' }]),
        })
        .reply(200, {
          ok: true,
        });
      const streamer = client.chatStream({
        channel: 'C0123456789',
        thread_ts: '123.000',
      });
      await streamer.stop({
        chunks: [{ type: 'markdown_text', text: 'stop chunk' }],
      });
      scope.done();
    });

    it('sends all text once and in order when append is called before earlier calls are done', async () => {
      const text = (value: string) => JSON.stringify([{ type: 'markdown_text', text: value }]);
      const args = { channel: 'C0123456789', ts: '123.123' };
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream', { channel: 'C0123456789', thread_ts: '123.000', chunks: text('one, ') })
        .delay(20)
        .reply(200, { ok: true, ts: '123.123' })
        .post('/api/chat.appendStream', { ...args, chunks: text('2, three, ') })
        .delay(20)
        .reply(200, { ok: true })
        .post('/api/chat.appendStream', { ...args, chunks: text('four, ') })
        .reply(200, { ok: true })
        .post('/api/chat.stopStream', { ...args, chunks: text('5') })
        .reply(200, { ok: true });
      const streamer = new WebClient(token, { retryConfig: { retries: 0 } }).chatStream({
        buffer_size: 5,
        channel: 'C0123456789',
        thread_ts: '123.000',
      });
      await Promise.all([
        ...['one, ', '2, ', 'three, ', 'four, ', '5'].map((markdown_text) => streamer.append({ markdown_text })),
        streamer.stop(),
      ]);
      scope.done();
    });

    it('sends the text of a failed append again with the next one', async () => {
      const scope = nock('https://slack.com')
        .post('/api/chat.startStream')
        .reply(200, { ok: false, error: 'internal_error' })
        .post('/api/chat.startStream', {
          channel: 'C0123456789',
          thread_ts: '123.000',
          chunks: JSON.stringify([{ type: 'markdown_text', text: 'hello world' }]),
        })
        .reply(200, { ok: true, ts: '123.123' });
      const streamer = new WebClient(token, { retryConfig: { retries: 0 } }).chatStream({
        buffer_size: 5,
        channel: 'C0123456789',
        thread_ts: '123.000',
      });
      await assert.rejects(streamer.append({ markdown_text: 'hello' }), /internal_error/);
      await streamer.append({ markdown_text: ' world' });
      scope.done();
    });
  });

  describe('filesUploadV2', () => {
    it('uploads a single file', async () => {
      const scope = nock('https://slack.com')
        .post('/api/files.getUploadURLExternal', { filename: 'test-txt.txt', length: 18 })
        .reply(200, {
          ok: true,
          file_id: 'F0123456789',
          upload_url: 'https://files.slack.com/upload/v1/abcdefghijklmnopqrstuvwxyz',
        })
        .post('/api/files.completeUploadExternal', { files: '[{"id":"F0123456789","title":"test-txt.txt"}]' })
        .reply(200, {
          ok: true,
          files: [
            {
              id: 'F0123456789',
              name: 'test-txt.txt',
              permalink: 'https://my-workspace.slack.com/files/U0123456789/F0123456789/test-txt.txt',
            },
          ],
        });
      const uploader = nock('https://files.slack.com').post('/upload/v1/abcdefghijklmnopqrstuvwxyz').reply(200);
      const client = new WebClient(token);
      const response = await client.filesUploadV2({
        file: fs.createReadStream('./test/fixtures/test-txt.txt'),
        filename: 'test-txt.txt',
      });
      const expected = {
        ok: true,
        files: [
          {
            ok: true,
            files: [
              {
                id: 'F0123456789',
                name: 'test-txt.txt',
                permalink: 'https://my-workspace.slack.com/files/U0123456789/F0123456789/test-txt.txt',
              },
            ],
            response_metadata: {},
          },
        ],
      };
      assert.deepStrictEqual(response, expected);
      scope.done();
      uploader.done();
    });

    it('uploads content', async () => {
      const scope = nock('https://slack.com')
        .post('/api/files.getUploadURLExternal', { filename: 'content.txt', length: 42 })
        .reply(200, {
          ok: true,
          file_id: 'F0101010101',
          upload_url: 'https://files.slack.com/upload/v1/abcdefghijklmnopqrstuvwxyz',
        })
        .post('/api/files.completeUploadExternal', {
          blocks: '[{"type":"section","text":{"type":"plain_text","text":"Hello"}}]',
          channel_id: 'C010101010',
          files: '[{"id":"F0101010101","title":"content.txt"}]',
        })
        .reply(200, {
          ok: true,
          files: [
            {
              id: 'F0101010101',
              name: 'content.txt',
              permalink: 'https://my-workspace.slack.com/files/U0123456789/F0101010101/content.txt',
            },
          ],
        });
      const uploader = nock('https://files.slack.com').post('/upload/v1/abcdefghijklmnopqrstuvwxyz').reply(200);
      const client = new WebClient(token);
      const response = await client.filesUploadV2({
        blocks: [{ type: 'section', text: { type: 'plain_text', text: 'Hello' } }],
        channel_id: 'C010101010',
        content: 'Words from another variable might go here!',
        filename: 'content.txt',
      });
      const expected = {
        ok: true,
        files: [
          {
            ok: true,
            files: [
              {
                id: 'F0101010101',
                name: 'content.txt',
                permalink: 'https://my-workspace.slack.com/files/U0123456789/F0101010101/content.txt',
              },
            ],
            response_metadata: {},
          },
        ],
      };
      assert.deepStrictEqual(response, expected);
      scope.done();
      uploader.done();
    });

    it('uploads a single file with a customized file share message', async () => {
      const scope = nock('https://slack.com')
        .post('/api/files.getUploadURLExternal', { filename: 'test-txt.txt', length: 18 })
        .reply(200, {
          ok: true,
          file_id: 'F0123456789',
          upload_url: 'https://files.slack.com/upload/v1/abcdefghijklmnopqrstuvwxyz',
        })
        .post('/api/files.completeUploadExternal', {
          channel_id: 'C0123456789',
          files: '[{"id":"F0123456789","title":"test-txt.txt"}]',
          icon_emoji: ':chart_with_upwards_trend:',
          icon_url: 'https://example.com/icon.png',
          username: 'My Bot',
        })
        .reply(200, { ok: true, files: [{ id: 'F0123456789', name: 'test-txt.txt' }] });
      const uploader = nock('https://files.slack.com').post('/upload/v1/abcdefghijklmnopqrstuvwxyz').reply(200);
      const client = new WebClient(token, { retryConfig: { retries: 0 } });
      await client.filesUploadV2({
        channel_id: 'C0123456789',
        file: fs.createReadStream('./test/fixtures/test-txt.txt'),
        filename: 'test-txt.txt',
        icon_emoji: ':chart_with_upwards_trend:',
        icon_url: 'https://example.com/icon.png',
        username: 'My Bot',
      });
      scope.done();
      uploader.done();
    });

    it('uploads multiple files with a customized file share message', async () => {
      const scope = nock('https://slack.com')
        .post('/api/files.getUploadURLExternal', { filename: 'first.txt', length: 5 })
        .reply(200, {
          ok: true,
          file_id: 'F0000000001',
          upload_url: 'https://files.slack.com/upload/v1/abcdefghijklmnopqrstuvwxyz',
        })
        .post('/api/files.getUploadURLExternal', { filename: 'second.txt', length: 6 })
        .reply(200, {
          ok: true,
          file_id: 'F0000000002',
          upload_url: 'https://files.slack.com/upload/v1/zyxwvutsrqponmlkjihgfedcba',
        })
        .post('/api/files.completeUploadExternal', {
          channel_id: 'C0123456789',
          files: '[{"id":"F0000000001","title":"first.txt"},{"id":"F0000000002","title":"second.txt"}]',
          icon_emoji: ':chart_with_upwards_trend:',
          icon_url: 'https://example.com/icon.png',
          username: 'My Bot',
        })
        .reply(200, { ok: true, files: [{ id: 'F0000000001' }, { id: 'F0000000002' }] });
      const uploader = nock('https://files.slack.com')
        .post('/upload/v1/abcdefghijklmnopqrstuvwxyz')
        .reply(200)
        .post('/upload/v1/zyxwvutsrqponmlkjihgfedcba')
        .reply(200);
      const client = new WebClient(token, { retryConfig: { retries: 0 } });
      await client.filesUploadV2({
        channel_id: 'C0123456789',
        icon_emoji: ':chart_with_upwards_trend:',
        icon_url: 'https://example.com/icon.png',
        username: 'My Bot',
        file_uploads: [
          { content: 'first', filename: 'first.txt' },
          { content: 'second', filename: 'second.txt' },
        ],
      });
      scope.done();
      uploader.done();
    });

    it('uploads multiple files', async () => {
      const scope = nock('https://slack.com')
        .post('/api/files.getUploadURLExternal', { filename: 'test-png.png', length: 55292, alt_txt: 'A test image' })
        .reply(200, {
          ok: true,
          file_id: 'F0000000001',
          upload_url: 'https://files.slack.com/upload/v1/zyxwvutsrqponmlkjihgfedcba',
        })
        .post('/api/files.getUploadURLExternal', { filename: 'test-txt.txt', length: 18 })
        .reply(200, {
          ok: true,
          file_id: 'F0123456789',
          upload_url: 'https://files.slack.com/upload/v1/abcdefghijklmnopqrstuvwxyz',
        })
        .post('/api/files.completeUploadExternal', (args) => {
          const { channel_id, thread_ts, initial_comment, files } = args;
          return (
            channel_id === 'C0123456789' &&
            thread_ts === '1223313423434.131321' &&
            initial_comment === 'success!' &&
            (files === '[{"id":"F0123456789","title":"test-txt.txt"},{"id":"F0000000001","title":"test-png.png"}]' ||
              files === '[{"id":"F0000000001","title":"test-png.png"},{"id":"F0123456789","title":"test-txt.txt"}]')
          );
        })
        .reply(200, {
          ok: true,
          files: [
            {
              id: 'F0123456789',
              name: 'test-txt.txt',
              permalink: 'https://my-workspace.slack.com/files/U0123456789/F0123456789/test-txt.txt',
            },
            {
              id: 'F0000000001',
              name: 'test-png.png',
              permalink: 'https://my-workspace.slack.com/files/U0123456789/F0000000001/test-png.png',
            },
          ],
        });
      const uploader = nock('https://files.slack.com')
        .post('/upload/v1/abcdefghijklmnopqrstuvwxyz')
        .reply(200)
        .post('/upload/v1/zyxwvutsrqponmlkjihgfedcba')
        .reply(200);
      const client = new WebClient(token, { allowAbsoluteUrls: false });
      const response = await client.filesUploadV2({
        channel_id: 'C0123456789',
        thread_ts: '1223313423434.131321',
        initial_comment: 'success!',
        file_uploads: [
          {
            file: fs.createReadStream('./test/fixtures/test-txt.txt'),
            filename: 'test-txt.txt',
          },
          {
            file: fs.createReadStream('./test/fixtures/test-png.png'),
            filename: 'test-png.png',
            alt_txt: 'A test image',
          },
        ],
      });
      const expected = {
        ok: true,
        files: [
          {
            ok: true,
            files: [
              {
                id: 'F0123456789',
                name: 'test-txt.txt',
                permalink: 'https://my-workspace.slack.com/files/U0123456789/F0123456789/test-txt.txt',
              },
              {
                id: 'F0000000001',
                name: 'test-png.png',
                permalink: 'https://my-workspace.slack.com/files/U0123456789/F0000000001/test-png.png',
              },
            ],
            response_metadata: {},
          },
        ],
      };
      assert.deepStrictEqual(response, expected);
      scope.done();
      uploader.done();
    });
  });

  describe('getAllFileUploads', () => {
    const client = new WebClient(token);
    it('adds a single file data to uploads with content supplied', async () => {
      const testWithContent = {
        content: 'Happiness!', // test string
        filename: 'happiness.txt',
        title: 'Testing Happiness',
        channel_id: 'C1234',
      };

      // returns exactly one file upload
      // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      const res = await client.getAllFileUploads(testWithContent);
      assert.strictEqual(res.length, 1);
    });
    it('adds a single file data to uploads with file supplied', async () => {
      const testWithFile = {
        file: './test/fixtures/test-txt.txt', // test string
        filename: 'test.txt',
        title: 'Test file',
        channel_id: 'C1234',
      };

      // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      const res = await client.getAllFileUploads(testWithFile);
      assert.strictEqual(res.length, 1);
    });
    it('adds multiple files data to an upload', async () => {
      const files = ['txt', 'jpg', 'svg', 'png'];
      const fileUploads = files.map((ext) => {
        const filename = `test-${ext}.${ext}`;
        return {
          file: fs.createReadStream(`./test/fixtures/${filename}`),
          filename,
        };
      });
      const entryWithFileUploads = {
        channel_id: 'C1234',
        initial_comment: 'Here is a single comment wit many files attached',
        title: 'Many files',
        file_uploads: fileUploads,
      };
      // 4 entries added
      // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      const res = await client.getAllFileUploads(entryWithFileUploads);
      assert.strictEqual(res.length, 4);

      // check the filename of each entry matches
      files.forEach((ext, idx) => {
        const filename = `test-${ext}.${ext}`;
        assert.strictEqual(res[idx].filename, filename);
      });
    });
    it('adds single and multiple files data to uploads', async () => {
      const files = ['txt', 'jpg', 'svg', 'png'];
      const fileUploads = files.map((ext) => {
        const filename = `test-${ext}.${ext}`;
        return {
          file: fs.createReadStream(`./test/fixtures/${filename}`),
          filename,
        };
      });
      const entryWithFileUploadsAndSingleFile = {
        file_uploads: fileUploads,
        file: './test/fixtures/test-txt.txt', // test string
        filename: 'test.txt',
        title: 'Test file',
        channel_id: 'C1234',
      };
      // 1 entry at the top level + 4 jobs from files in files_uploads
      // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      const res = await client.getAllFileUploads(entryWithFileUploadsAndSingleFile);
      assert.strictEqual(res.length, 5);
    });
    it('rejects when a file_uploads stream errors while the top level file is read', async () => {
      const slowFile = new Readable({ read() {} });
      const missingFile = fs.createReadStream('./test/fixtures/does-not-exist.txt');
      const options = {
        file: slowFile,
        filename: 'slow.txt',
        channel_id: 'C1234',
        file_uploads: [{ file: missingFile, filename: 'missing.txt' }],
      };
      // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      await assert.rejects(client.getAllFileUploads(options), (err: unknown) => {
        assert.ok(err instanceof WebAPIFileUploadReadFileDataError);
        assert.strictEqual((err.cause as NodeJS.ErrnoException).code, 'ENOENT');
        return true;
      });
    });
    it('rejects a file_uploads entry with a top-level-only channel_id without crashing on its unread stream', async () => {
      const missingFile = fs.createReadStream('./test/fixtures/does-not-exist.txt');
      const closed = new Promise((resolve) => missingFile.on('close', resolve));
      const options = {
        channel_id: 'C1234',
        file_uploads: [{ file: missingFile, filename: 'missing.txt', channel_id: 'C1234' }],
      };
      // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      await assert.rejects(client.getAllFileUploads(options), WebAPIFileUploadInvalidArgumentsError);
      await closed;
    });
    it('rejects invalid top level channels without crashing on the unread file stream', async () => {
      const missingFile = fs.createReadStream('./test/fixtures/does-not-exist.txt');
      const closed = new Promise((resolve) => missingFile.on('close', resolve));
      const options = { file: missingFile, filename: 'missing.txt', channels: 'C1234,C5678' };
      // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      await assert.rejects(client.getAllFileUploads(options), WebAPIFileUploadInvalidArgumentsError);
      await closed;
    });
    it('handles multiple files with a single channel_id, initial_comment and/or thread_ts', async () => {
      const validPattern = {
        initial_comment: 'Here are the files!',
        thread_ts: '1223313423434.131321',
        channel_id: 'C123',
        file_uploads: [
          {
            file: './test/fixtures/test-txt.txt',
            filename: 'test-txt.txt',
          },
          {
            file: './test/fixtures/test-png.png',
            filename: 'test-png.png',
          },
        ],
      };
      const invalidPattern = {
        file_uploads: [
          {
            file: './test/fixtures/test-txt.txt',
            filename: 'test-txt.txt',
            initial_comment: 'Here are the files!',
            thread_ts: '1223313423434.131321',
            channel_id: 'C123',
          },
          {
            file: './test/fixtures/test-png.png',
            filename: 'test-png.png',
            initial_comment: 'Here are the files!',
            thread_ts: '1223313423434.131321',
            channel_id: 'C123',
          },
        ],
      };
      // in this case the two file uploads should be sent along with a single
      // message corresponding to initial_comment
      // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      const res = await client.getAllFileUploads(validPattern);
      for (const entry of res) {
        assert.strictEqual(entry.initial_comment, validPattern.initial_comment);
        assert.strictEqual(entry.thread_ts, validPattern.thread_ts);
        assert.strictEqual(entry.channel_id, validPattern.channel_id);
      }

      // in this case, there should be an error
      try {
        // @ts-expect-error getAllFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
        await client.getAllFileUploads(invalidPattern);
        assert.fail('Should have thrown an error for invalid arguments but didnt');
      } catch (error) {
        assert.strictEqual((error as Error).message, buildInvalidFilesUploadParamError());
      }
    });
  });

  describe('fetchAllUploadURLExternal', () => {
    beforeEach(() => {
      client = new WebClient(token);
    });
    it('makes calls to files.getUploadURLExternal for each fileUpload', async () => {
      const testFileUploads = [
        {
          channel_id: 'C1234',
          filename: 'test-txt.txt',
          initial_comment: 'Doo ba doo here is the: test-txt.txt',
          title: 'Spaghetti test-txt.txt',
          data: Buffer.from('Here is a txt file'),
          length: 18,
        },
      ];

      const spy = sinon.spy();
      client.files.getUploadURLExternal = spy;
      // @ts-expect-error fetchAllFileUploadURLExternal is a private method, TODO: refactor into own function/module that is more easily testable
      await client.fetchAllUploadURLExternal(testFileUploads);
      assert.strictEqual(spy.calledOnce, true);
    });
    it('honours overriden token provided as an argument', async () => {
      const tokenOverride = 'overriden-token';
      const testFileUploads = [
        {
          channel_id: 'C1234',
          filename: 'test-txt.txt',
          initial_comment: 'Doo ba doo here is the: test-txt.txt',
          title: 'Spaghetti test-txt.txt',
          data: Buffer.from('Here is a txt file'),
          length: 18,
          token: tokenOverride,
        },
      ];

      const spy = sinon.spy();
      client.files.getUploadURLExternal = spy;
      // @ts-expect-error fetchAllFileUploadURLExternal is a private method, TODO: refactor into own function/module that is more easily testable
      await client.fetchAllUploadURLExternal(testFileUploads);
      assert.strictEqual(
        spy.calledWith(sinon.match({ token: tokenOverride })),
        true,
        'token override not passed through to underlying `files.getUploadURLExternal` API method',
      );
    });
  });

  describe('completeFileUploads', () => {
    beforeEach(() => {
      client = new WebClient(token);
    });
    it('rejects with an error when missing required file id', async () => {
      const invalidTestFileUploadsToComplete = [
        {
          channel_id: 'C1234',
          // missing file_id field
          filename: 'test-txt.txt',
          initial_comment: 'Doo ba doo here is the: test-txt.txt',
          title: 'Spaghetti test-txt.txt',
        },
      ];

      // should reject because of missing file_id
      try {
        // @ts-expect-error completeFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
        await client.completeFileUploads(invalidTestFileUploadsToComplete);
        assert.fail('Should have errored but did not');
      } catch (err) {
        assert.strictEqual((err as Error).message, 'Missing required file id for file upload completion');
      }
    });
    it('makes calls to files.completeUploadExternal for each fileUpload', async () => {
      const testFileUploadsToComplete = [
        {
          channel_id: 'C1234',
          file_id: 'test',
          filename: 'test-txt.txt',
          initial_comment: 'Doo ba doo here is the: test-txt.txt',
          title: 'Spaghetti test-txt.txt',
        },
      ];

      const spy = sinon.spy();
      client.files.completeUploadExternal = spy;
      // @ts-expect-error completeFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      await client.completeFileUploads(testFileUploadsToComplete);
      assert.strictEqual(spy.calledOnce, true);
    });
    it('honours overriden token provided as an argument', async () => {
      const tokenOverride = 'overriden-token';
      const testFileUploadsToComplete = [
        {
          channel_id: 'C1234',
          file_id: 'test',
          filename: 'test-txt.txt',
          initial_comment: 'Doo ba doo here is the: test-txt.txt',
          title: 'Spaghetti test-txt.txt',
          token: tokenOverride,
        },
      ];

      const spy = sinon.spy();
      client.files.completeUploadExternal = spy;
      // @ts-expect-error completeFileUploads is a private method, TODO: refactor into own function/module that is more easily testable
      await client.completeFileUploads(testFileUploadsToComplete);
      assert.strictEqual(
        spy.calledWith(sinon.match({ token: tokenOverride })),
        true,
        'token override not passed through to underlying `files.completeUploadExternal` API method',
      );
    });
  });

  describe('postFileUploadsToExternalURL', () => {
    const client = new WebClient(token);

    it('rejects with an error when missing required upload_url', async () => {
      const invalidTestFileUploadsToComplete = [
        {
          channel_id: 'C1234',
          // missing upload_url field
          filename: 'test-txt.txt',
          initial_comment: 'Doo ba doo here is the: test-txt.txt',
          title: 'Spaghetti test-txt.txt',
        },
      ];

      // should reject because of missing upload_url
      try {
        // @ts-expect-error postFileUploadsToExternalURL is a private method, TODO: refactor into own function/module that is more easily testable
        await client.postFileUploadsToExternalURL(invalidTestFileUploadsToComplete);
        assert.fail('Should have rejected with an error but did not');
      } catch (error) {
        assert.strictEqual((error as Error).message.startsWith('No upload url found for file'), true);
      }
    });
  });

  describe('request errors always attach original', () => {
    it("the 'original' property is always attached to request errors", async () => {
      const scope = nock('https://slack.com').post(/api/).replyWithError('Request failed!!');
      const client = new WebClient(token, {
        retryConfig: { retries: 0 },
      });

      try {
        await client.apiCall('conversations/list');
        assert.fail('Should have thrown');
      } catch (error) {
        assert.ok(error instanceof WebAPIRequestError);
        assert.strictEqual(error.code, ErrorCode.RequestError);
        assert.ok(error.original instanceof Error);
        assert.strictEqual(error.cause, error.original);
        scope.done();
      }
    });
  });
});

// Helpers
function parseUserAgentIntoMetadata(userAgent: string) {
  // naive implementation, this might break on platforms whose names or version numbers have spaces or slashes in them,
  // and that if app metadata keys or values have spaces or slashes in them.
  const parts = userAgent.split(' ');
  return parts.reduce(
    (digest, part) => {
      const [key, val] = part.split('/');
      digest[key] = val;
      return digest;
    },
    {} as Record<string, string | undefined>,
  );
}

function responseInterruptedMidBody(contentType = 'application/json'): Response {
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('{"ok":'));
      controller.error(new TypeError('terminated'));
    },
  });
  return new Response(body, { status: 200, headers: { 'content-type': contentType } });
}
