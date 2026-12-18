[@slack/web-api](../index.md) / AdminConversationsBulkSetExcludeFromSlackAiArguments

# Interface: AdminConversationsBulkSetExcludeFromSlackAiArguments

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:57](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L57)

## Extends

- `TokenOverridable`

## Properties

### channel\_ids

```ts
channel_ids: [string, ...string[]];
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:62](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L62)

#### Description

An array of channel IDs to exclude from Slack AI.

#### Example

```ts
["C12345", "C98765"]
```

***

### exclude

```ts
exclude: boolean;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:67](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L67)

#### Description

Whether the channels should be excluded from Slack AI.

#### Example

```ts
true
```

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
