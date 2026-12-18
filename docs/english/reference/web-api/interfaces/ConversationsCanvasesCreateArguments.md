[@slack/web-api](../index.md) / ConversationsCanvasesCreateArguments

# Interface: ConversationsCanvasesCreateArguments

Defined in: [packages/web-api/src/types/request/canvas.ts:105](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L105)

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

### document\_content?

```ts
document_content?: DocumentContent;
```

Defined in: [packages/web-api/src/types/request/canvas.ts:110](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L110)

#### Description

Structure describing the type and value of the content to create. The markdown content is limited to
1 MiB (1,048,576 characters).

***

### title?

```ts
title?: string;
```

Defined in: [packages/web-api/src/types/request/canvas.ts:112](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L112)

#### Description

Title of the newly created canvas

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
