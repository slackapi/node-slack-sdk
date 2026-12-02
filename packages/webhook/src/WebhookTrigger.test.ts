import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'node:test';
import nock from 'nock';

import {
  type CodedError,
  ErrorCode,
  IncomingWebhookHTTPError,
  SlackWebhookError,
  WebhookTriggerHTTPError,
  WebhookTriggerRequestError,
} from './errors';
import { addAppMetadata } from './instrument';
import { LogLevel } from './logger';
import { rapidRetryPolicy } from './retry-policies';
import { WebhookTrigger } from './WebhookTrigger';

const url = 'https://hooks.slack.com/triggers/FAKETRIGGER';

describe('WebhookTrigger', () => {
  afterEach(() => {
    nock.cleanAll();
  });

  describe('constructor()', () => {
    it('should build a default webhook trigger given a URL', () => {
      const trigger = new WebhookTrigger(url);
      assert.ok(trigger instanceof WebhookTrigger);
    });

    it('should create a default webhook trigger with a default timeout', () => {
      const trigger = new WebhookTrigger(url);
      // biome-ignore lint/suspicious/noExplicitAny: accessing private property for test assertion
      assert.strictEqual((trigger as any).timeout, 0);
    });

    it('should store the timeout passed by the user', () => {
      const givenTimeout = 100;
      const trigger = new WebhookTrigger(url, { timeout: givenTimeout });
      // biome-ignore lint/suspicious/noExplicitAny: accessing private property for test assertion
      assert.strictEqual((trigger as any).timeout, givenTimeout);
    });

    it('should throw when the URL is missing or empty', () => {
      // biome-ignore lint/suspicious/noExplicitAny: exercising the runtime guard with invalid input
      assert.throws(() => new WebhookTrigger(undefined as any), /URL is required/);
      assert.throws(() => new WebhookTrigger(''), /URL is required/);
    });

    it('should warn when URL contains /services/', () => {
      const warnings: string[] = [];
      const logger = {
        debug() {},
        info() {},
        warn(...msg: string[]) {
          warnings.push(msg.join(' '));
        },
        error() {},
        setLevel() {},
        getLevel() {
          return LogLevel.WARN;
        },
        setName() {},
      };
      new WebhookTrigger('https://hooks.slack.com/services/T000/B000/abc', { logger });
      assert.strictEqual(warnings.length, 1);
      assert.ok(warnings[0].includes('IncomingWebhook'));
    });

    it('should not warn when URL contains /triggers/', () => {
      const warnings: string[] = [];
      const logger = {
        debug() {},
        info() {},
        warn(...msg: string[]) {
          warnings.push(msg.join(' '));
        },
        error() {},
        setLevel() {},
        getLevel() {
          return LogLevel.WARN;
        },
        setName() {},
      };
      new WebhookTrigger('https://hooks.slack.com/triggers/T000/abc', { logger });
      assert.strictEqual(warnings.length, 0);
    });

    it('should use a given logger as-is and ignore logLevel', () => {
      const calls: string[] = [];
      const logger = {
        debug() {},
        info() {},
        warn(...msg: string[]) {
          calls.push(msg.join(' '));
        },
        error() {},
        setLevel() {
          calls.push('setLevel');
        },
        getLevel() {
          return LogLevel.WARN;
        },
        setName() {
          calls.push('setName');
        },
      };
      new WebhookTrigger(url, { logger, logLevel: LogLevel.ERROR });
      assert.deepStrictEqual(calls, ['The logLevel given to WebhookTrigger was ignored as you also gave logger']);
    });
  });

  describe('send()', () => {
    let trigger: WebhookTrigger;
    beforeEach(() => {
      trigger = new WebhookTrigger(url);
    });

    describe('on success', () => {
      it('should return results in a Promise', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/, (body) => {
            assert.deepStrictEqual(body, { key: 'value' });
            return true;
          })
          .reply(200, { ok: true });
        const result = await trigger.send({ key: 'value' });
        assert.deepStrictEqual(result, { ok: true });
        scope.done();
      });

      it('should send an empty body and resolve when called without a payload', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/, (body) => {
            assert.deepStrictEqual(body, {});
            return true;
          })
          .reply(200, { ok: true });
        const result = await trigger.send();
        assert.strictEqual(result.ok, true);
        scope.done();
      });

      it('should resolve to { ok: true } on an empty 2xx body', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(200);
        const result = await trigger.send({ key: 'value' });
        assert.deepStrictEqual(result, { ok: true });
        scope.done();
      });

      it('should resolve to { ok: true } on a non-JSON 2xx body', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(200, 'ok');
        const result = await trigger.send({ key: 'value' });
        assert.deepStrictEqual(result, { ok: true });
        scope.done();
      });

      it('should surface a valid { ok: false } JSON body', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(200, { ok: false, error: 'trigger_error' });
        const result = await trigger.send({ key: 'value' });
        assert.deepStrictEqual(result, { ok: false, error: 'trigger_error' });
        scope.done();
      });
    });

    describe('on failure', () => {
      it('should reject on an HTTP error status', async () => {
        const statusCode = 500;
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(statusCode);
        try {
          await trigger.send({ key: 'value' });
          assert.fail('expected rejection');
        } catch (error) {
          assert.ok(error instanceof WebhookTriggerHTTPError);
          assert.ok(error instanceof SlackWebhookError);
          assert.ok(!(error instanceof IncomingWebhookHTTPError));
          assert.match(error.message, new RegExp(String(statusCode)));
        }
        scope.done();
      });

      it('should fail with RequestError when the API request fails', async () => {
        const trigger = new WebhookTrigger('https://localhost:8999/api/');
        try {
          await trigger.send({ key: 'value' });
          assert.fail('expected rejection');
        } catch (error) {
          assert.ok(error instanceof WebhookTriggerRequestError);
          assert.ok(error instanceof SlackWebhookError);
          assert.strictEqual(error.code, ErrorCode.RequestError);
          assert.ok(error.original instanceof Error);
          assert.strictEqual(error.cause, error.original);
        }
      });

      it('should reject with an HTTPError carrying the response body on a 401', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(401, { ok: false, error: 'invalid_auth' });
        try {
          await trigger.send({ key: 'value' });
          assert.fail('expected rejection');
        } catch (error) {
          assert.ok(error instanceof WebhookTriggerHTTPError);
          assert.ok(!(error instanceof IncomingWebhookHTTPError));
          assert.strictEqual(error.code, ErrorCode.HTTPError);
          assert.strictEqual(error.statusCode, 401);
          assert.deepStrictEqual(JSON.parse(error.body), { ok: false, error: 'invalid_auth' });
        }
        scope.done();
      });
    });

    describe('fetch', () => {
      it('should call the fetch function without the trigger as its receiver', async () => {
        function receiverCheckedFetch(this: unknown): Promise<Response> {
          if (this !== undefined && this !== globalThis) {
            return Promise.reject(new TypeError('Illegal invocation'));
          }
          return Promise.resolve(Response.json({ ok: true }));
        }
        const trigger = new WebhookTrigger(url, { fetch: receiverCheckedFetch });
        const result = await trigger.send({ key: 'value' });
        assert.strictEqual(result.ok, true);
      });

      it('should reject with an HTTPError without following a redirect', async () => {
        const redirectTarget = nock('https://elsewhere.example').post('/').reply(200, { ok: true });
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(302, '', { Location: 'https://elsewhere.example/' });
        try {
          await trigger.send({ key: 'value' });
          assert.fail('expected rejection');
        } catch (error) {
          assert.ok(error instanceof WebhookTriggerHTTPError);
          assert.strictEqual(error.statusCode, 302);
          assert.strictEqual(redirectTarget.isDone(), false);
        }
        scope.done();
      });
    });

    describe('User-Agent header', () => {
      it('should send the User-Agent header with every request', async () => {
        const scope = nock('https://hooks.slack.com', {
          reqheaders: {
            'User-Agent': (value) => {
              return /@slack:webhook/.test(value);
            },
          },
        })
          .post(/triggers/)
          .reply(200, { ok: true });
        try {
          const trigger = new WebhookTrigger(url);
          await trigger.send({ key: 'value' });
        } finally {
          scope.done();
        }
      });

      it('should send app metadata added via addAppMetadata in the User-Agent header', async () => {
        const scope = nock('https://hooks.slack.com', {
          reqheaders: {
            'User-Agent': (value) => value.includes('my-tool/1.2.3') && /@slack:webhook/.test(value),
          },
        })
          .post(/triggers/)
          .reply(200, { ok: true });
        try {
          addAppMetadata({ name: 'my-tool', version: '1.2.3' });
          const trigger = new WebhookTrigger(url);
          await trigger.send({ key: 'value' });
        } finally {
          scope.done();
        }
      });
    });

    describe('retries', () => {
      it('retries a 5xx then succeeds when a retry policy is set', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(503)
          .post(/triggers/)
          .reply(200, { ok: true });
        const trigger = new WebhookTrigger(url, { retryConfig: rapidRetryPolicy });
        const result = await trigger.send({ key: 'value' });
        assert.strictEqual(result.ok, true);
        scope.done();
      });

      it('does not retry a 4xx even when a retry policy is set', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(400);
        const trigger = new WebhookTrigger(url, { retryConfig: rapidRetryPolicy });
        try {
          await trigger.send({ key: 'value' });
          assert.fail('expected rejection');
        } catch (error) {
          assert.strictEqual((error as CodedError).code, ErrorCode.HTTPError);
        }
        // Only one interceptor is registered; a retry would leave it unmatched
        // and scope.done() would throw.
        scope.done();
      });

      it('does not retry a 429 even when a retry policy is set', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(429);
        const trigger = new WebhookTrigger(url, { retryConfig: rapidRetryPolicy });
        try {
          await trigger.send({ key: 'value' });
          assert.fail('expected rejection');
        } catch (error) {
          assert.strictEqual((error as CodedError).code, ErrorCode.HTTPError);
        }
        // Only one interceptor is registered; a retry would leave it unmatched
        // and scope.done() would throw.
        scope.done();
      });

      it('does not retry an empty 2xx body even when a retry policy is set', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(200);
        const trigger = new WebhookTrigger(url, { retryConfig: rapidRetryPolicy });
        const result = await trigger.send({ key: 'value' });
        assert.deepStrictEqual(result, { ok: true });
        scope.done();
      });

      it('gives up with the HTTP error after exhausting retries', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(500)
          .post(/triggers/)
          .reply(500);
        const trigger = new WebhookTrigger(url, {
          retryConfig: { retries: 1, minTimeout: 0, maxTimeout: 1 },
        });
        try {
          await trigger.send({ key: 'value' });
          assert.fail('expected rejection');
        } catch (error) {
          assert.strictEqual((error as CodedError).code, ErrorCode.HTTPError);
        }
        scope.done();
      });

      it('does not retry by default (no retryConfig)', async () => {
        const scope = nock('https://hooks.slack.com')
          .post(/triggers/)
          .reply(503);
        const trigger = new WebhookTrigger(url);
        try {
          await trigger.send({ key: 'value' });
          assert.fail('expected rejection');
        } catch (error) {
          assert.strictEqual((error as CodedError).code, ErrorCode.HTTPError);
        }
        scope.done();
      });
    });
  });
});
