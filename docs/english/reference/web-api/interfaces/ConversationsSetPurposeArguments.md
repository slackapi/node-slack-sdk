[@slack/web-api](../index.md) / ConversationsSetPurposeArguments

# Interface: ConversationsSetPurposeArguments

Defined in: [packages/web-api/src/types/request/conversations.ts:244](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L244)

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

### purpose

```ts
purpose: string;
```

Defined in: [packages/web-api/src/types/request/conversations.ts:246](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L246)

#### Description

The description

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
