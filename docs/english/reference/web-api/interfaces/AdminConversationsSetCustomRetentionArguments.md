[@slack/web-api](../index.md) / AdminConversationsSetCustomRetentionArguments

# Interface: AdminConversationsSetCustomRetentionArguments

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:242](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L242)

## Extends

- `ChannelID`
- `TokenOverridable`

## Properties

### channel\_id

```ts
channel_id: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:85](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L85)

#### Description

Encoded channel ID.

#### Inherited from

`ChannelID.channel_id`

***

### duration\_days

```ts
duration_days: number;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:244](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L244)

#### Description

The message retention duration in days to set for this conversation.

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
