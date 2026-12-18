[@slack/web-api](../index.md) / ConversationsKickArguments

# Interface: ConversationsKickArguments

Defined in: [packages/web-api/src/types/request/conversations.ts:129](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L129)

## Extends

- `Channel`
- `TokenOverridable`

## Properties

### channel

```ts
channel: string;
```

Defined in: [packages/web-api/src/types/request/conversations.ts:15](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L15)

#### Description

ID of conversation.

#### Inherited from

`Channel.channel`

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

### user

```ts
user: string;
```

Defined in: [packages/web-api/src/types/request/conversations.ts:131](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L131)

#### Description

User ID to be removed.
