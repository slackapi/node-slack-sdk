[@slack/web-api](../index.md) / ConversationsSetTopicArguments

# Interface: ConversationsSetTopicArguments

Defined in: [packages/web-api/src/types/request/conversations.ts:250](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L250)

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

### topic

```ts
topic: string;
```

Defined in: [packages/web-api/src/types/request/conversations.ts:252](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L252)

#### Description

The new topic string. Does not support formatting or linkification.
