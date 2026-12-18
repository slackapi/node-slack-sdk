[@slack/web-api](../index.md) / AdminConversationsKickArguments

# Interface: AdminConversationsKickArguments

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:169](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L169)

## Extends

- `TokenOverridable`

## Properties

### channel\_id

```ts
channel_id: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:171](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L171)

#### Description

ID of conversation to remove users from.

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

### user\_ids

```ts
user_ids: [string, ...string[]];
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:173](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L173)

#### Description

The users to remove from the channel.
