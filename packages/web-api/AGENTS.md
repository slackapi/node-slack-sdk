# AGENTS.md — @slack/web-api

Instructions for AI coding agents working on this package.

## Package Overview

The core Slack Web API client. Wraps every Slack API method with typed request arguments and response types, automatic retries, rate limiting, cursor pagination, and streaming support.

## Architecture

`src/WebClient.ts` extends the `Methods` class (`src/methods.ts`) which defines all API method bindings. Key internals:

- **Axios** for HTTP requests
- **p-queue** for request concurrency control
- **p-retry** for automatic retries with backoff
- **ChatStreamer** (`src/ChatStreamer.ts`) for streaming support via `chatStream()`
- Built-in cursor pagination via `paginate()`
- Rate limiting with emitted events

## Critical Rules

1. **Never manually edit `src/types/response/*.ts`** — these are auto-generated. Look for the "DO NOT EDIT" banner.
2. **Request types ARE manually maintained** — `src/types/request/` is hand-written code.
3. **Use Biome**, not ESLint/Prettier — config is in `biome.json` at repo root.
4. **Response type imports use individual files**, not the barrel — e.g., `import type { ChatPostMessageResponse } from './types/response/ChatPostMessageResponse'`.
5. **Request type imports use the barrel** — `import type { ChatPostMessageArguments } from './types/request'`.

## Naming Conventions

- **Types**: PascalCase
  - Request: `{Namespace}{Action}Arguments` (e.g., `ChatPostMessageArguments`)
  - Response: `{Namespace}{Action}Response` (e.g., `ChatPostMessageResponse`)
- **Methods**: camelCase matching the API
  - e.g., `chat.postMessage` -> `postMessage`

## Development Philosophy

- **Follow existing patterns exactly** — when adding a new method, match the style of adjacent methods.
- **Reuse mixins** from `common.ts` and namespace-specific files rather than duplicating field definitions.
- **Every API method needs four things**: request type, response type, method binding, and type tests.
- **JSDoc on method bindings**: Always include `@description` and `@see` with a link to the API reference.

## Adding a New Slack API Method

This is the most common contribution. The steps below are the usual path, in order. Copy the most recent method commit (`git log --oneline --grep 'feat(web-api): add .* method'`) rather than older code. When a method doesn't fit the pattern (see [Special Cases](#special-cases)), follow its closest sibling and say why in the pull request.

Everywhere a method is listed (`src/methods.ts`, `src/types/request/<namespace>.ts`, `src/types/request/index.ts` and the `test-d.ts` file), add it in sorted order by method name. Don't re-sort existing lines.

### Step 1: Look Up the API Method Documentation

Reference: `https://docs.slack.dev/reference/methods/{method.name}`

For example, for `chat.appendStream`: https://docs.slack.dev/reference/methods/chat.appendStream

The page gives the arguments, their descriptions and the tokens and scopes the method accepts. Leave out arguments the page doesn't list. When a live response disagrees with the page, follow the live response and note the difference in the pull request.

### Step 2: Generate Response Types

```bash
bash scripts/generate-web-api-types.sh
```

This script:

1. Clones/updates `slackapi/java-slack-sdk` into `tmp/java-slack-sdk`
2. Reads JSON response samples from `tmp/java-slack-sdk/json-logs/samples/api/`
3. Runs `scripts/code_generator.rb` which uses quicktype to generate TypeScript types
4. Outputs `*Response.ts` files to `src/types/response/`
5. Regenerates `src/types/response/index.ts`
6. Runs `npm run lint:fix` on the generated files

**Prerequisites**: Ruby and npm must be installed.

Generated response types look like this (example: `ChatAppendStreamResponse.ts`):

```typescript
import type { WebAPICallResult } from '../../WebClient';
export type ChatAppendStreamResponse = WebAPICallResult & {
  channel?: string;
  error?: string;
  needed?: string;
  ok?: boolean;
  provided?: string;
  ts?: string;
};
```

All generated files extend `WebAPICallResult` and have all properties optional.

**Note**: If the JSON sample doesn't exist yet in `java-slack-sdk`, the API method has not been added to that project yet. The maintainers need to add it there first before it can be added here.

#### Generating from an unmerged `java-slack-sdk` branch

The script runs `git pull origin main` in `tmp/java-slack-sdk`, so it only sees samples that have merged. To generate from a `java-slack-sdk` branch that adds the method's sample, link that checkout and run the generator directly:

```bash
mkdir -p tmp && ln -sfn <path to the java-slack-sdk checkout> tmp/java-slack-sdk
(cd scripts && npm install && ruby ./code_generator.rb)
npm run lint:fix
```

`tmp/` and `scripts/node_modules` are ignored by git. `scripts/package-lock.json` pins quicktype and is committed.

#### Keeping only your response type

The generator rewrites every response file, and some unrelated ones drift from the samples between runs. Keep your new `*Response.ts` and its line in `index.ts`, and restore the files you didn't mean to change:

```bash
git checkout -- $(git status --short packages/web-api/src/types/response | awk '$1=="M"{print $2}' | grep -v '/index.ts$')
```

Keep an existing response file only when your change is meant to update it. The diff to `index.ts` should be the one added export line.

#### Merge order

`index.ts` is rebuilt from the samples on `java-slack-sdk`'s `main`. If this package's pull request merges before the `java-slack-sdk` one that adds the sample, the next regeneration drops the export. Merge the `java-slack-sdk` pull request first, or both together, and link it from this one.

### Step 3: Add Request Argument Types

File: `src/types/request/<namespace>.ts`

Create an interface/type for the method's arguments. Reuse mixins from `src/types/request/common.ts`:

| Mixin                       | Purpose                                      |
| --------------------------- | -------------------------------------------- |
| `TokenOverridable`          | Optional `token` override                    |
| `CursorPaginationEnabled`   | `cursor` + `limit` pagination                |
| `TimelinePaginationEnabled` | `oldest` + `latest` + `inclusive` pagination |
| `TraditionalPagingEnabled`  | `count` + `page` pagination                  |
| `OptionalTeamAssignable`    | Optional `team_id`                           |
| `LocaleAware`               | Optional `include_locale`                    |

Also reuse namespace-specific mixins from the same file (e.g., `Channel`, `ChannelAndTS`, `AsUser` in `chat.ts`).

- `admin.*` argument types live in `src/types/request/admin/<namespace>.ts`.
- When every argument is optional, wrap the type in `OptionalArgument<...>` from `../helpers`, like `TodosListArguments`.
- Type an argument with a fixed set of values as a union of its string values.
- Prefer flat arguments: when the docs say "one of `file` or `url`", make both optional fields on one interface (like `AppsIconSetArguments`) rather than a union of interfaces.
- Each `@description` is the argument's description from the docs page.

**Example** — `ChatAppendStreamArguments` from `src/types/request/chat.ts`:

```typescript
export interface ChatAppendStreamArguments extends TokenOverridable, ChannelAndTS, Partial<MarkdownText> {
  /**
   * @description An array of chunk objects to append to the stream.
   * Either `markdown_text` or `chunks` is required.
   */
  chunks?: AnyChunk[];
}
```

### Step 4: Export Request Types

File: `src/types/request/index.ts`

Add the new type to the appropriate export block:

```typescript
export type {
  ChatAppendStreamArguments,
  ChatStartStreamArguments,
  ChatStopStreamArguments,
  // ... existing exports
} from './chat';
```

### Step 5: Add Method Binding

File: `src/methods.ts`

1. Import the argument and response types at the top of the file.
2. Add a method binding in the appropriate namespace object of the `Methods` class.

**Import pattern**:

```typescript
// Request types are imported from the request index barrel
import type {
  ChatAppendStreamArguments,
  // ...
} from './types/request';

// Response types are imported from individual files
import type { ChatAppendStreamResponse } from './types/response/ChatAppendStreamResponse';
```

**Note**: Request types are imported from the barrel `./types/request` (already grouped by namespace), but response types are imported from their individual files (e.g., `./types/response/ChatAppendStreamResponse`).

**Binding pattern** — within the appropriate namespace object in the `Methods` class:

```typescript
public readonly chat = {
  /**
   * @description Appends text to an existing streaming conversation.
   * @see {@link https://docs.slack.dev/reference/methods/chat.appendStream `chat.appendStream` API reference}.
   */
  appendStream: bindApiCall<ChatAppendStreamArguments, ChatAppendStreamResponse>(this, 'chat.appendStream'),
  // ...
};
```

**`bindApiCall` vs `bindApiCallWithOptionalArgument`**:

- `bindApiCall` — for methods with **required** arguments (most methods)
- `bindApiCallWithOptionalArgument` — for methods where **all arguments are optional**

The `@description` is the method's description from the docs page, minus any sentence about something the SDK already does for the caller. Biome's `organizeImports` sorts the import lists, so `npm run lint:fix` puts new imports in place.

### Step 6: Add Type Tests

File: `test/types/methods/<namespace>.test-d.ts`

Add both sad path (should error) and happy path (should compile) tests:

```typescript
import { expectAssignable, expectError } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// chat.appendStream
// -- sad path
expectError(web.chat.appendStream()); // lacking argument
expectError(web.chat.appendStream({})); // empty argument
expectError(
  web.chat.appendStream({
    channel: 'C1234', // missing ts and markdown_text
  }),
);

// -- happy path
expectAssignable<Parameters<typeof web.chat.appendStream>>([
  {
    channel: 'C1234',
    ts: '1234.56',
    markdown_text: 'hello',
  },
]);
```

`admin.*` tests go in `test/types/methods/admin.<namespace>.test-d.ts`. The usual cases:

- **Some arguments required:** sad paths for no argument, `{}`, each required argument missing, and an empty required array; a happy path that passes every argument.
- **Every argument optional:** happy paths for no argument, `{}` and every argument; a sad path for an invalid value, such as a string outside an enum's union.

Add a case only for a new shape. A method that reuses another method's argument type needs no copy of its tests.

### Step 7: Add a Changeset

File: `.changeset/<method-slug>.md` at the repository root (or run `npm run changeset`):

```txt
---
"@slack/web-api": minor
---

feat(web-api): add [`chat.appendStream`](https://docs.slack.dev/reference/methods/chat.appendStream) method
```

### Step 8: Validate

Build the internal packages `web-api` depends on, then run its tests. `npm test` builds the package, runs the tsd type tests and runs the unit tests:

```bash
npm run build --workspace=packages/logger
npm run build --workspace=packages/types
npm test --workspace=packages/web-api
npm run lint
```

`npm run docs` rewrites `docs/english/reference/` in CI, so don't commit its output in a method pull request.

### Checklist

- [ ] Looked up method docs at `https://docs.slack.dev/reference/methods/{method.name}`
- [ ] Generated the response type from the `java-slack-sdk` sample and kept only its file and `index.ts` line
- [ ] Added request argument type in `src/types/request/<namespace>.ts`
- [ ] Exported new request type from `src/types/request/index.ts`
- [ ] Imported argument + response types in `src/methods.ts`
- [ ] Added method binding with `bindApiCall` in appropriate namespace
- [ ] Added sad/happy path type tests in `test/types/methods/<namespace>.test-d.ts`
- [ ] Added a changeset in `.changeset/`
- [ ] Verified: `npm test --workspace=packages/web-api`

### Pull Requests for New Methods

Open one pull request per method, titled `feat(web-api): add <method> method`, using `.github/PULL_REQUEST_TEMPLATE.md`. Link the `java-slack-sdk` pull request the response type comes from, and say that the generator ran and unrelated drift was left out. When several methods are added together, stack their pull requests in sorted method order, each based on the one before, since they edit the same lines.

When you have a token with the method's scopes, call it live before opening the pull request (an Enterprise org admin's user token for `admin.*` methods): after `npm run build`, load `packages/web-api/dist/index.js` from your checkout and call the method with each argument, both forms of a list argument, pagination through `next_cursor`, and a documented error. For a method that changes data, create throwaway resources first and remove them after. A method that needs state a test workspace can't make (a `trigger_id`, a manager app) can still show its request shape: a documented error past argument validation, like `invalid_trigger_id`, means the payload was accepted. Say in the pull request what was called and what came back, without workspace names, IDs or people.

### Special Cases

- **List and object arguments.** `WebClient` sends any argument that isn't a string, number, boolean or binary data as a JSON string, so an array goes out as `["a","b"]`, not `a,b`. Confirm in the live check that the method accepts the JSON form, and say in the pull request if it doesn't.
- **File uploads.** Only `Buffer` values (and streams, which are read into buffers first, like `users.setPhoto`'s `image`) are sent as `multipart/form-data`. Type a file argument as `Buffer`, like `AppsIconSetArguments`'s `file`. `files.upload` is retired and `files.uploadV2` is a helper over several methods, so neither is a pattern for a new upload method.
- **`admin.*` and Enterprise-only methods.** Their argument types and type tests live in the `admin` files above. They take an org admin's user token, so their live check needs an Enterprise org.
- **Tokens other than a bot token.** `TokenOverridable` gives every method an optional `token`. A method that takes a configuration token or an app-level token uses the same field, and its `@description` says which token it needs.
- **Deprecated and retired methods.** Keep the binding and add a `@deprecated` tag that names the replacement, like `assistant.threads.setStatus`. Removing a method or argument is a breaking change that waits for a major version.
- **A method with no `java-slack-sdk` sample yet.** Add the method and its sample there first, then generate from that branch (see [Generating from an unmerged `java-slack-sdk` branch](#generating-from-an-unmerged-java-slack-sdk-branch)). Don't write a `*Response.ts` by hand.

## Code Generation

`scripts/generate-web-api-types.sh` (run from repo root):

1. Clones or pulls `slackapi/java-slack-sdk` into `tmp/`
2. Runs `npm install` in `scripts/` for quicktype
3. Executes `scripts/code_generator.rb`
4. Runs `npm run lint:fix` on generated output

Before quicktype reads a sample, `scripts/sample_normalizer.rb` blanks its placeholder values and renumbers the keys of each object it reads as a map. Its tests are in `scripts/sample_normalizer_test.rb`, which CI runs with `ruby scripts/sample_normalizer_test.rb`.

The `.github/workflows/response-types.yml` workflow runs the same steps against `java-slack-sdk` when its `json-logs/samples/api/` samples change on `main`, which `java-slack-sdk` signals with a `json-logs` repository dispatch. It opens a `feat(web-api): add webapi response changes as of <date>` pull request on the `response-types` branch with a minor changeset, or updates the one already open, and closes it when the response types on `main` match the samples again. Generation runs without credentials and hands a patch to a second job that holds the slackapi App token. Run it by hand with `gh workflow run response-types.yml -f ref=<java-slack-sdk branch, tag or commit>`.

The workflow's changeset only says that the response types were updated. Before the pull request merges, rewrite it to match the actual changes: each response type that changed, its method linked to its docs.slack.dev reference page, and the fields added, removed or widened. A later run rebuilds the branch and its changeset from `main`, so check the changeset again at the final head.

## Testing

```bash
npm test --workspace=packages/web-api           # all tests
npm run test:types --workspace=packages/web-api # tsd only
```

- **Test framework**: `node:test` (built-in) with `node:assert/strict` for assertions
- **Test runner**: `node --experimental-test-coverage --experimental-test-isolation=none --import tsx --test`
- **Unit tests**: `*.test.{ts,js}` files alongside source (e.g., `src/WebClient.test.ts`)
- **Type tests**: tsd (`*.test-d.ts` files in `test/types/`)
- **Integration tests**: CommonJS, ESM, and TypeScript compatibility checks
- **Coverage output**: `lcov.info` at package root (not in `coverage/` dir)
- **Test results**: `test-results.xml` at package root (JUnit format)

## Common Pitfalls

- **Biome import organization is disabled** for `src/index.ts` in Biome config.
- **Biome overrides exist for generated code** — `src/types/response/**/*.ts` has relaxed rules (`noBannedTypes: off`, `noExplicitAny: off`).
