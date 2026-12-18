[@slack/web-api](../index.md) / ChatGetPermalinkArguments

# Interface: ChatGetPermalinkArguments

Defined in: [packages/web-api/src/types/request/chat.ts:189](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L189)

## Extends

- `ChannelAndMessageTS`
- `TokenOverridable`

## Properties

### channel

```ts
channel: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:22](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L22)

#### Description

Channel ID for the message.

#### Inherited from

`ChannelAndMessageTS.channel`

***

### message\_ts

```ts
message_ts: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:30](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L30)

#### Description

A message's `ts` value, uniquely identifying it within a channel

#### Inherited from

`ChannelAndMessageTS.message_ts`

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
