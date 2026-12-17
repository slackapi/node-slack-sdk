[@slack/types](../index.md) / RichTextMessageMention

# Interface: RichTextMessageMention

Defined in: [block-kit/block-elements.ts:1274](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1274)

## Description

Renders as a link to a Slack message.

## See

[Message mention element reference](https://docs.slack.dev/reference/block-kit/block-elements/message-mention-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### author\_id?

```ts
author_id?: string;
```

Defined in: [block-kit/block-elements.ts:1290](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1290)

#### Description

ID of the author of the message.

***

### channel\_id

```ts
channel_id: string;
```

Defined in: [block-kit/block-elements.ts:1282](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1282)

#### Description

The ID of the channel containing the message.

***

### message\_ts

```ts
message_ts: string;
```

Defined in: [block-kit/block-elements.ts:1286](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1286)

#### Description

The timestamp of the message to link to.

***

### style?

```ts
style?: RichTextStyle;
```

Defined in: [block-kit/extensions.ts:109](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L109)

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text?

```ts
text?: string;
```

Defined in: [block-kit/block-elements.ts:1298](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1298)

#### Description

Text representing the message.

***

### thread\_ts?

```ts
thread_ts?: string;
```

Defined in: [block-kit/block-elements.ts:1294](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1294)

#### Description

Timestamp of when the message mention occurred.

***

### type

```ts
type: "message_mention";
```

Defined in: [block-kit/block-elements.ts:1278](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1278)

#### Description

The type of object; in this case, "message_mention".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:1302](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1302)

#### Description

URL of the message.
