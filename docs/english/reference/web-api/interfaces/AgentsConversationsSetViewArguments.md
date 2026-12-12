[@slack/web-api](../index.md) / AgentsConversationsSetViewArguments

# Interface: AgentsConversationsSetViewArguments

Defined in: [packages/web-api/src/types/request/agents.ts:158](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L158)

## Extends

- `TokenOverridable`

## Properties

### access\_level?

```ts
access_level?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:205](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L205)

#### Description

For `canvas` and `list` views: access level granted to the channel for the canvas or list tab.
Defaults to `write`. Use `comment` to grant channel members comment access (read and comment, no editing) so the
agent remains the sole author of the canvas text. For a list your agent didn't create, the level is capped at your
agent's own access to the list.

***

### agent\_content\_hash?

```ts
agent_content_hash?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:210](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L210)

#### Description

For canvas views: hash of the canvas-derived markdown the agent last wrote, recorded so the agent can
later detect human edits to the canvas. Opaque to the server.

***

### base\_branch?

```ts
base_branch?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:214](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L214)

#### Description

For diff views: base branch name for display purposes.

***

### blocks?

```ts
blocks?: (Block | KnownBlock)[];
```

Defined in: [packages/web-api/src/types/request/agents.ts:190](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L190)

#### Description

Block Kit blocks to render in the view tab. Required when `type` is `block_kit`; ignored otherwise.

***

### canvas\_id?

```ts
canvas_id?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:192](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L192)

#### Description

Encoded ID of the canvas to attach as the view. Required when `type` is `canvas`; ignored otherwise.

***

### channel\_id

```ts
channel_id: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:160](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L160)

#### Description

ID of the code channel to render the view in.

***

### content?

```ts
content?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:182](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L182)

#### Description

View content. For `html`, a full self-contained HTML document; for `diff`, raw unified diff text.
Capped at 1,000,000 bytes; larger content returns `content_too_large`. The cap is enforced by the handler (not
schema `maxLength`) so the documented error code actually surfaces instead of a generic argument-validation
failure. Required when `type` is `diff`. For `html`, pass exactly one of `content` or `file_id`.

***

### csp?

```ts
csp?: object;
```

Defined in: [packages/web-api/src/types/request/agents.ts:226](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L226)

#### connect\_domains?

```ts
connect_domains?: string[];
```

##### Description

Origins the view may fetch()/XHR/WebSocket to. Accepted and stored, but not honored at render time yet.

#### resource\_domains?

```ts
resource_domains?: string[];
```

##### Description

Origins the view may load scripts/styles/fonts/images/media from, merged into the curated CDN allowlist at render time.

#### Description

Content-Security-Policy domain declarations for the view. Domains are validated server-side
(https-only, no private/internal hosts) and persisted. Only resource_domains is honored at render time today; connect_domains is accepted and stored for forward-compatibility but NOT honored yet.

***

### file\_id?

```ts
file_id?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:188](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L188)

#### Description

For `html` views: ID of an HTML file your bot uploaded, attached as the view instead of `content`.
Subject to the same 1,000,000 byte cap as `content`, and can't be combined with `csp`. Your app owns the file: to
change the view, upload a new file and call again with the same `view_key`. Ignored for other view types.

***

### head\_branch?

```ts
head_branch?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:216](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L216)

#### Description

For diff views: head branch name for display purposes.

***

### list\_id?

```ts
list_id?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:198](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L198)

#### Description

Encoded ID of the Slack List to attach as the view. Required when `type` is `list`; ignored otherwise.
The list must be one the calling agent created or one already shared in the channel. If the list already has a tab
in the channel, that tab is reused and keeps its access level.

***

### name?

```ts
name?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:221](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L221)

#### Description

Display label for the view tab (`name` wins if both are
supplied). Defaults to the last path segment of `view_key`, stripped of any .html/.htm extension.

***

### pr\_url?

```ts
pr_url?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:212](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L212)

#### Description

For pull_request views: the pull request's URL. Required when `type` is `pull_request`; ignored otherwise.

***

### token?

```ts
token?: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:43](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L43)

#### Description

Overridable authentication token bearing required scopes.

#### Inherited from

`TokenOverridable.token`

***

### type?

```ts
type?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:167](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L167)

#### Description

The kind of view to create or update: `html`, `diff`, `block_kit`, `canvas`, `list`, or
`pull_request`. Defaults to `html`. Determines which other arguments are required: `html` requires exactly one of
`content` or `file_id`, `diff` requires `content`, `block_kit` requires `blocks`, `canvas` requires `canvas_id`,
`list` requires `list_id`, and `pull_request` requires `pr_url` and `view_key`.

***

### view\_key?

```ts
view_key?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:175](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L175)

#### Description

Agent-assigned stable identity for the view (for example, the source file path on the agent's
machine, or `owner/repo#number` for a pull request). Used as the upsert key: calls with the same `view_key` and
`type` update the same view. Required for `html`, `block_kit`, and `pull_request` views. Optional for `diff`: omit
it to write the channel's Code tab diff, or pass one to create or update a keyed diff with its own tab. Ignored for
`canvas` and `list` (the canvas or list identifies the view).
