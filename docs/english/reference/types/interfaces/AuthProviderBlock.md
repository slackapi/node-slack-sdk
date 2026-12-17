[@slack/types](../index.md) / AuthProviderBlock

# Interface: AuthProviderBlock

Defined in: [block-kit/blocks.ts:146](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L146)

## Description

Displays authentication provider information, including its icon, name, and connection state.

## See

[Auth provider block reference](https://docs.slack.dev/reference/block-kit/blocks/auth-provider-block).

## Extends

- [`Block`](Block.md)

## Properties

### accessory?

```ts
accessory?: Overflow;
```

Defined in: [block-kit/blocks.ts:209](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L209)

#### Description

Overflow menu shown when connected (e.g., Switch accounts). Slack adds **Disconnect** as its first
option, so up to four of your own options are shown. Picking **Disconnect** arrives on this overflow's `action_id`
with a `selected_option.value` of `auth_provider_disconnect` and no provider `value`. Options of your own that use
that value are dropped. Don't use `auth_provider_connect` or `auth_provider_disconnect` as the overflow's
`action_id`.

***

### auth\_url?

```ts
auth_url?: string;
```

Defined in: [block-kit/blocks.ts:183](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L183)

#### Description

OAuth redirect URL opened when the user clicks **Connect**. Must be HTTPs format on a host listed in
`features.user_connections.auth_hosts`, or
[localhost while you develop](https://docs.slack.dev/authentication/standardized-auth#local-development).
Maximum 3,000 characters.

***

### block\_id?

```ts
block_id?: string;
```

Defined in: [block-kit/blocks.ts:52](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L52)

#### Description

A string acting as a unique identifier for a block. If not specified, a `block_id` will be generated.
You can use this `block_id` when you receive an interaction payload to
[identify the source of the action](https://docs.slack.dev/interactivity/handling-user-interaction#payloads).
Maximum length for this field is 255 characters. `block_id` should be unique for each message and each iteration of
a message. If a message is updated, use a new `block_id`.

#### Inherited from

[`Block`](Block.md).[`block_id`](Block.md#block_id)

***

### connected\_context?

```ts
connected_context?: PlainTextElement;
```

Defined in: [block-kit/blocks.ts:201](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L201)

#### Description

Additional context about the connection, such as an org, tenant, or workspace name. Kept the same way
as `connected_identity`. Maximum 75 characters.

***

### connected\_identity?

```ts
connected_identity?: PlainTextElement;
```

Defined in: [block-kit/blocks.ts:196](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L196)

#### Description

Display name of the connected account, shown when `is_connected` is `true`. Slack keeps it for up to
an hour to show your views and never saves it with a view, so send it every time you publish or update a view, and
republish a Home tab to keep showing it. Maximum 75 characters.

***

### description?

```ts
description?: PlainTextElement;
```

Defined in: [block-kit/blocks.ts:171](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L171)

#### Description

Brief description of what this connection enables. Shown only while the user isn't connected.
Maximum 150 characters.

***

### disconnect\_url?

```ts
disconnect_url?: string;
```

Defined in: [block-kit/blocks.ts:190](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L190)

#### Description

URL opened when the user clicks **Disconnect**. Must be HTTPs format on a host listed in
`features.user_connections.auth_hosts`, or
[localhost while you develop](https://docs.slack.dev/authentication/standardized-auth#local-development).
Maximum 3,000 characters.

***

### fallback?

```ts
fallback?: KnownBlock[];
```

Defined in: [block-kit/blocks.ts:214](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L214)

#### Description

Stable blocks rendered by clients that don't recognize `auth_provider`, spliced into the parent blocks
array.

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: [block-kit/blocks.ts:176](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L176)

#### Description

URL for the provider icon image. Must be HTTPs format. Falls back to the app's avatar when absent. If
the image fails to load, Slack shows a default icon. Maximum 3,000 characters.

***

### is\_connected

```ts
is_connected: boolean;
```

Defined in: [block-kit/blocks.ts:166](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L166)

#### Description

Whether this provider is currently connected or disconnected. Slack records this state for the user,
so an omitted value would be indistinguishable from an explicit `false` and silently mark the user as disconnected.

***

### name

```ts
name: PlainTextElement;
```

Defined in: [block-kit/blocks.ts:161](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L161)

#### Description

Human-readable name of the provider. Maximum 75 characters.

***

### type

```ts
type: "auth_provider";
```

Defined in: [block-kit/blocks.ts:150](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L150)

#### Description

The type of block. For an auth-provider block, `type` is always `auth_provider`.

#### Overrides

[`Block`](Block.md).[`type`](Block.md#type)

***

### value

```ts
value: string;
```

Defined in: [block-kit/blocks.ts:157](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L157)

#### Description

Unique identifier for this provider within the app. Sent as the `value` of the **Connect** button and
the standalone **Disconnect** button in interaction payloads, which identifies the provider. Their `action_id`s are
always `auth_provider_connect` and `auth_provider_disconnect`. A **Disconnect** folded into your `accessory`
overflow menu arrives on that overflow's `action_id` instead. Maximum 150 characters.
