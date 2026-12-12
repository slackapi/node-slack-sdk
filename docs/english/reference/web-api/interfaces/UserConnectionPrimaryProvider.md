[@slack/web-api](../index.md) / UserConnectionPrimaryProvider

# Interface: UserConnectionPrimaryProvider

Defined in: [packages/web-api/src/types/request/apps.ts:119](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L119)

## Extends

- `Omit`\<[`AuthProviderBlock`](AuthProviderBlock.md), `"type"` \| `"block_id"` \| `"fallback"`\>

## Properties

### accessory?

```ts
accessory?: Overflow;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:132

#### Description

Overflow menu shown when connected (e.g., Switch accounts). Slack adds **Disconnect** as its first
option, so up to four of your own options are shown. Picking **Disconnect** arrives on this overflow's `action_id`
with a `selected_option.value` of `auth_provider_disconnect` and no provider `value`. Options of your own that use
that value are dropped. Don't use `auth_provider_connect` or `auth_provider_disconnect` as the overflow's
`action_id`.

#### Inherited from

[`AuthProviderBlock`](AuthProviderBlock.md).[`accessory`](AuthProviderBlock.md#accessory)

***

### auth\_url?

```ts
auth_url?: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:106

#### Description

OAuth redirect URL opened when the user clicks **Connect**. Must be HTTPs format on a host listed in
`features.user_connections.auth_hosts`, or
[localhost while you develop](https://docs.slack.dev/authentication/standardized-auth#local-development).
Maximum 3,000 characters.

#### Inherited from

[`AuthProviderBlock`](AuthProviderBlock.md).[`auth_url`](AuthProviderBlock.md#auth_url)

***

### connected\_context?

```ts
connected_context?: PlainTextElement;
```

Defined in: [packages/web-api/src/types/request/apps.ts:131](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L131)

#### Description

Additional context about the connection, such as an org, tenant, or workspace name. Maximum 75
characters.

#### Overrides

[`AuthProviderBlock`](AuthProviderBlock.md).[`connected_context`](AuthProviderBlock.md#connected_context)

***

### connected\_identity?

```ts
connected_identity?: PlainTextElement;
```

Defined in: [packages/web-api/src/types/request/apps.ts:126](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L126)

#### Description

Display name of the connected account, shown when `is_connected` is `true`. Maximum 75 characters.

#### Overrides

[`AuthProviderBlock`](AuthProviderBlock.md).[`connected_identity`](AuthProviderBlock.md#connected_identity)

***

### description?

```ts
description?: PlainTextElement;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:94

#### Description

Brief description of what this connection enables. Shown only while the user isn't connected.
Maximum 150 characters.

#### Inherited from

[`AuthProviderBlock`](AuthProviderBlock.md).[`description`](AuthProviderBlock.md#description)

***

### disconnect\_url?

```ts
disconnect_url?: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:113

#### Description

URL opened when the user clicks **Disconnect**. Must be HTTPs format on a host listed in
`features.user_connections.auth_hosts`, or
[localhost while you develop](https://docs.slack.dev/authentication/standardized-auth#local-development).
Maximum 3,000 characters.

#### Inherited from

[`AuthProviderBlock`](AuthProviderBlock.md).[`disconnect_url`](AuthProviderBlock.md#disconnect_url)

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:99

#### Description

URL for the provider icon image. Must be HTTPs format. Falls back to the app's avatar when absent. If
the image fails to load, Slack shows a default icon. Maximum 3,000 characters.

#### Inherited from

[`AuthProviderBlock`](AuthProviderBlock.md).[`icon_url`](AuthProviderBlock.md#icon_url)

***

### is\_connected

```ts
is_connected: boolean;
```

Defined in: [packages/web-api/src/types/request/apps.ts:124](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L124)

#### Description

Whether this provider is currently connected or disconnected. Slack records this state for the user,
so an omitted value is rejected with `invalid_arguments` instead of defaulting to `false`.

#### Overrides

[`AuthProviderBlock`](AuthProviderBlock.md).[`is_connected`](AuthProviderBlock.md#is_connected)

***

### name

```ts
name: PlainTextElement;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:84

#### Description

Human-readable name of the provider. Maximum 75 characters.

#### Inherited from

[`AuthProviderBlock`](AuthProviderBlock.md).[`name`](AuthProviderBlock.md#name)

***

### value

```ts
value: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:80

#### Description

Unique identifier for this provider within the app. Sent as the `value` of the **Connect** button and
the standalone **Disconnect** button in interaction payloads, which identifies the provider. Their `action_id`s are
always `auth_provider_connect` and `auth_provider_disconnect`. A **Disconnect** folded into your `accessory`
overflow menu arrives on that overflow's `action_id` instead. Maximum 150 characters.

#### Inherited from

[`AuthProviderBlock`](AuthProviderBlock.md).[`value`](AuthProviderBlock.md#value)
