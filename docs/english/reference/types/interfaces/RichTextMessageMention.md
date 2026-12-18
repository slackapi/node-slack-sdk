[@slack/types](../index.md) / RichTextMessageMention

# Interface: RichTextMessageMention

Defined in: [block-kit/block-elements.ts:1281](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1281)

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

Defined in: [block-kit/block-elements.ts:1297](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1297)

#### Description

ID of the author of the message.

***

### channel\_id

```ts
channel_id: string;
```

Defined in: [block-kit/block-elements.ts:1289](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1289)

#### Description

The ID of the channel containing the message.

***

### message\_ts

```ts
message_ts: string;
```

Defined in: [block-kit/block-elements.ts:1293](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1293)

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

Defined in: [block-kit/block-elements.ts:1305](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1305)

#### Description

Text representing the message.

***

### thread\_ts?

```ts
thread_ts?: string;
```

Defined in: [block-kit/block-elements.ts:1301](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1301)

#### Description

Timestamp of when the message mention occurred.

***

### type

```ts
type: "message_mention";
```

Defined in: [block-kit/block-elements.ts:1285](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1285)

#### Description

The type of object; in this case, "message_mention".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:1309](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1309)

#### Description

URL of the message.
