[@slack/web-api](../index.md) / RichTextMessageMention

# Interface: RichTextMessageMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:972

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:988

#### Description

ID of the author of the message.

***

### channel\_id

```ts
channel_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:980

#### Description

The ID of the channel containing the message.

***

### message\_ts

```ts
message_ts: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:984

#### Description

The timestamp of the message to link to.

***

### style?

```ts
style?: object;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:75

#### bold?

```ts
bold?: boolean;
```

##### Description

When `true`, boldens the text in this element. Defaults to `false`.

#### code?

```ts
code?: boolean;
```

##### Description

When `true`, the text is preformatted in an inline code style. Defaults to `false.

#### italic?

```ts
italic?: boolean;
```

##### Description

When `true`, italicizes the text in this element. Defaults to `false`.

#### strike?

```ts
strike?: boolean;
```

##### Description

When `true`, strikes through the text in this element. Defaults to `false`.

#### underline?

```ts
underline?: boolean;
```

##### Description

When `true`, underlines the text in this element. Defaults to `false`.

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text?

```ts
text?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:996

#### Description

Text representing the message.

***

### thread\_ts?

```ts
thread_ts?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:992

#### Description

Timestamp of when the message mention occurred.

***

### type

```ts
type: "message_mention";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:976

#### Description

The type of object; in this case, "message_mention".

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1000

#### Description

URL of the message.
