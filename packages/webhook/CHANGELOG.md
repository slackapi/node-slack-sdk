# @slack/webhook

## 8.1.2

### Patch Changes

- 7e6796e: fix(webhook): let ES modules import `retryPolicies` by name on Node.js 20 and 22, where `import { retryPolicies } from '@slack/webhook'` threw `SyntaxError: Named export 'retryPolicies' not found`.
- Updated dependencies [445b3f5]
- Updated dependencies [e04ed73]
- Updated dependencies [585a4b1]
- Updated dependencies [cae133b]
- Updated dependencies [e020555]
- Updated dependencies [dfe2172]
  - @slack/types@3.5.0

## 8.1.1

### Patch Changes

- 1889ee3: fix(webhook): send `IncomingWebhook` and `WebhookTrigger` requests on Cloudflare Workers by calling `fetch` without the client as its receiver and not using `redirect: "error"`; a redirect response now rejects with an HTTP error

## 8.1.0

### Minor Changes

- c043b50: feat: warn when a URL pattern mismatches the webhook class

  `IncomingWebhook` and `WebhookTrigger` now accept optional `logger` and `logLevel` options. On construction, `IncomingWebhook` warns when the URL contains `/triggers/` and `WebhookTrigger` warns when the URL contains `/services/`, so a URL used with the wrong class shows up in the logs before anything is sent.

### Patch Changes

- 713f176: fix: use the `fetch`, `timeout` and `retryConfig` given to `IncomingWebhook.send()`

  `send()` accepted these options but only used the ones given to the constructor. Options given to `send()` now apply to that call, and fall back to the constructor's when left out.
- 8011e1d: fix: stop `IncomingWebhook.send()` from posting the `timeout` and `retryConfig` options

  These options were already removed from the constructor defaults, but options given to `send()` were merged in afterward and posted in the payload. They're now removed from every payload before it's sent.
- Updated dependencies [fd8f6dd]
- Updated dependencies [bce2a92]
  - @slack/types@3.3.1

## 8.0.2

### Patch Changes

- 0ee1d99: fix: revert internal packages requiring esm loading for backward compatible support ([#2711](https://github.com/slackapi/node-slack-sdk/issues/2711))

## 8.0.1

### Patch Changes

- 3a459f6: fix: stop `WebhookTrigger.send()` from retrying after a successful delivery

  A 2xx response with an empty or non-JSON body no longer throws. It now resolves to `{ ok: true }`. Before this fix that body threw a parse error, which was retried as a request error and caused duplicate Workflow Builder runs. A valid `{ ok: false, error }` body is still surfaced to the caller.

- Updated dependencies [916d8e9]
- Updated dependencies [f5e9a01]
  - @slack/types@3.1.0

## 8.0.0

### Major Changes

- fc98c8c: Drop Node.js 18 support. The minimum supported Node.js version is now 20.
- fc98c8c: Restructured error classes to use proper `Error` subclasses extending a new `SlackWebhookError` base class.

  **Breaking changes to `IncomingWebhookHTTPError`:**
  - The `original` property has been removed. HTTP response details are now direct properties:
    - `statusCode: number`
    - `statusMessage: string`
    - `body: string`
  - Migrate from `error.original.response.status` to `error.statusCode`, `error.original.response.data` to `error.body`, etc.

  **Breaking changes to `IncomingWebhookRequestError`:**
  - The `original` property is now a standard `Error` (previously it was an `AxiosError`). The original error is also available via the standard `cause` property.

  **Removed factory functions** (use `new` with the corresponding class instead):
  - `requestErrorWithOriginal()` → `new IncomingWebhookRequestError(original)`
  - `httpErrorWithOriginal()` → `new IncomingWebhookHTTPError(statusCode, statusMessage, body)`
  - `errorWithCode()` — Use the specific error class directly.

  **Migration:** Replace `if (error.code === ErrorCode.HTTPError)` with `if (error instanceof IncomingWebhookHTTPError)`. You can also catch all webhook errors with `if (error instanceof SlackWebhookError)`.

  The `CodedError` interface is deprecated — use `instanceof` checks with the `SlackWebhookError` base class or specific error subclasses instead.

- fc98c8c: Replaced `axios` with the standard Fetch API for HTTP transport.

  **Removed options from `IncomingWebhookDefaultArguments`:**
  - **`agent`** — Use the new `fetch` option to provide a custom fetch implementation with proxy or TLS support. For proxies, prefer the built-in `http.setGlobalProxyFromEnv()` or `NODE_USE_ENV_PROXY=1` (Node.js 24+). For advanced use cases:

    ```ts
    import { fetch, Agent } from "undici";
    const webhook = new IncomingWebhook(url, {
      fetch: (url, init) =>
        fetch(url, {
          ...init,
          dispatcher: new Agent({ connect: { ca: myCA } }),
        }),
    });
    ```

  The `axios` dependency has been removed. The default fetch implementation is `globalThis.fetch` (available in Node.js 20+). The `timeout` option remains available and is implemented via `AbortController`.

### Minor Changes

- fc98c8c: feat: add `WebhookTrigger` class for Workflow Builder triggers and opt-in retries for `IncomingWebhook` and `WebhookTrigger`

  `WebhookTrigger` surfaces its own `WebhookTriggerHTTPError` and `WebhookTriggerRequestError` (subclasses of `SlackWebhookError`), so trigger failures can be distinguished from `IncomingWebhook` failures via `instanceof`.

### Patch Changes

- Updated dependencies [fc98c8c]
  - @slack/types@3.0.0

## 7.1.0

### Minor Changes

- 59124ef: feat: export `addAppMetadata` for external instrumentation use

## 7.0.9

### Patch Changes

- 3a9c444: build(deps): bump minimum axios version to 1.15.0

## 7.0.8

### Patch Changes

- b8d922f: build: add support for node 24
- Updated dependencies [b8d922f]
  - @slack/types@2.20.1

## 7.0.7

### Patch Changes

- 370cf22: chore(deps): bump axios to ^1.13.5
