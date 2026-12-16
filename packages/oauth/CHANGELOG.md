# @slack/oauth

## 4.0.2

### Patch Changes

- 9da2a6a: fix(oauth): let ES modules import `ClearStateStore`, `FileInstallationStore`, `MemoryInstallationStore` and `defaultRenderHtmlForInstallPath` by name on Node.js 20 and 22, where `import { FileInstallationStore } from '@slack/oauth'` threw `SyntaxError: Named export 'FileInstallationStore' not found`.
- Updated dependencies [390d959]
- Updated dependencies [3292b84]
- Updated dependencies [98616eb]
- Updated dependencies [98e0d41]
- Updated dependencies [dda9e45]
- Updated dependencies [0348e94]
- Updated dependencies [711a3b5]
- Updated dependencies [9d0f014]
- Updated dependencies [f8c4681]
- Updated dependencies [951231a]
- Updated dependencies [8d1c9f6]
- Updated dependencies [39b0a6d]
- Updated dependencies [015ed2e]
- Updated dependencies [108d6c4]
- Updated dependencies [104fa4e]
- Updated dependencies [7f991f4]
- Updated dependencies [4ec7d8b]
- Updated dependencies [c472ce8]
- Updated dependencies [b62b7e0]
- Updated dependencies [c960171]
- Updated dependencies [b515e7f]
- Updated dependencies [e04443c]
- Updated dependencies [694ef60]
- Updated dependencies [1642940]
- Updated dependencies [f3a6db0]
- Updated dependencies [176dffd]
- Updated dependencies [783b504]
- Updated dependencies [e832230]
  - @slack/web-api@8.9.0

## 4.0.1

### Patch Changes

- 1edd7e6: fix(oauth): delete org-wide installations from `FileInstallationStore` by honoring `isEnterpriseInstall` in `deleteInstallation`, as `fetchInstallation` already does
- Updated dependencies [acb7343]
- Updated dependencies [6b8c465]
- Updated dependencies [9b4f046]
- Updated dependencies [12cff67]
- Updated dependencies [7611ffa]
- Updated dependencies [feb3eed]
- Updated dependencies [b1f4041]
- Updated dependencies [8f7bf08]
- Updated dependencies [811120f]
- Updated dependencies [4c162e2]
- Updated dependencies [fd4b4a7]
- Updated dependencies [e3b9e9e]
- Updated dependencies [9aff56c]
- Updated dependencies [292e0ea]
- Updated dependencies [0c10fb6]
- Updated dependencies [20fc181]
- Updated dependencies [8fd532c]
- Updated dependencies [16d168c]
- Updated dependencies [5f4ed40]
- Updated dependencies [b85a7ec]
- Updated dependencies [45ec25d]
- Updated dependencies [eec5888]
- Updated dependencies [5e3e21c]
  - @slack/web-api@8.7.0

## 4.0.0

### Major Changes

- fc98c8c: Drop Node.js 18 support. The minimum supported Node.js version is now 20.
- fc98c8c: Error classes now extend a new `SlackOAuthError` abstract base class (which extends `Error`), bringing `@slack/oauth` in line with the error handling in `@slack/web-api` and `@slack/webhook`. You can catch any error thrown by this package with `if (error instanceof SlackOAuthError)`, in addition to the existing per-class `instanceof` checks (`AuthorizationError`, `InstallerInitializationError`, etc.).

  `AuthorizationError` now populates the standard [`Error.cause`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause) property with the underlying error when one is available (for example, the failure that caused `authorize()` to reject). The existing `original` property is still present and carries the same value.

  ```javascript
  import { AuthorizationError } from "@slack/oauth";

  try {
    await installer.authorize({ teamId, enterpriseId });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      console.log(error.cause); // the underlying error
      console.log(error.original); // same value — kept for backward compat
    }
  }
  ```

  The `error.code` property and `ErrorCode` enum values are unchanged, so existing `error.code` checks continue to work. The `CodedError` interface is retained (it is part of the public `CallbackOptions#failure` callback signature), but for new code we recommend `instanceof` checks against `SlackOAuthError` or a specific subclass.

  Note: `error.name` now reflects the specific class name (e.g. `'AuthorizationError'`) instead of the generic `'Error'`. If you branch on `error.name`, update those checks accordingly.

- fc98c8c: Updated the internal `@slack/web-api` dependency from `^7` to `^8`. If you pass `clientOptions` to `InstallProvider`, the following options are no longer available:
  - **`clientOptions.agent`** — Use `clientOptions.fetch` with a custom fetch implementation instead.
  - **`clientOptions.tls`** — Configure TLS via `clientOptions.fetch` or the `NODE_EXTRA_CA_CERTS` environment variable.

  ```js
  import { InstallProvider } from "@slack/oauth";
  import { fetch, Agent } from "undici";

  const installer = new InstallProvider({
    clientId: process.env.SLACK_CLIENT_ID,
    clientSecret: process.env.SLACK_CLIENT_SECRET,
    stateSecret: "my-secret",
    clientOptions: {
      fetch: (url, init) =>
        fetch(url, {
          ...init,
          dispatcher: new Agent({ connect: { ca: myCA } }),
        }),
    },
  });
  ```

  See the `@slack/web-api` v8 changelog for the full list of breaking changes that affect `clientOptions`.

### Patch Changes

- Updated dependencies [fc98c8c]
- Updated dependencies [fc98c8c]
- Updated dependencies [fc98c8c]
- Updated dependencies [bb49d99]
- Updated dependencies [fc98c8c]
- Updated dependencies [fc98c8c]
- Updated dependencies [fc98c8c]
  - @slack/logger@5.0.0
  - @slack/web-api@8.0.0

## 3.0.5

### Patch Changes

- dbd38e2: fix: write files to the file installation store using the path.join method
- b8d922f: build: add support for node 24
- Updated dependencies [75649f4]
- Updated dependencies [b8d922f]
- Updated dependencies [b8d922f]
  - @slack/web-api@7.15.0
  - @slack/logger@4.0.1
