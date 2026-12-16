[@slack/web-api](../index.md) / RichTextMessageMention

# Interface: RichTextMessageMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1158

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1174

#### Description

ID of the author of the message.

***

### channel\_id

```ts
channel_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1166

#### Description

The ID of the channel containing the message.

***

### message\_ts

```ts
message_ts: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1170

#### Description

The timestamp of the message to link to.

***

### style?

```ts
style?: RichTextStyle;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:97

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text?

```ts
text?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1182

#### Description

Text representing the message.

***

### thread\_ts?

```ts
thread_ts?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1178

#### Description

Timestamp of when the message mention occurred.

***

### type

```ts
type: "message_mention";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1162

#### Description

The type of object; in this case, "message_mention".

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1186

#### Description

URL of the message.
