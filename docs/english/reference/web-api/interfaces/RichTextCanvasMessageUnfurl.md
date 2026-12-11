[@slack/web-api](../index.md) / RichTextCanvasMessageUnfurl

# Interface: RichTextCanvasMessageUnfurl

Defined in: packages/types/dist/block-kit/block-elements.d.ts:823

## Description

Renders as an inline preview of a message inside a canvas message.

## See

[Canvas message unfurl element reference](https://docs.slack.dev/reference/block-kit/block-elements/canvas-message-unfurl-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### root\_message\_channel

```ts
root_message_channel: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:835

#### Description

The channel the root message was posted in.

***

### root\_message\_ts

```ts
root_message_ts: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:831

#### Description

The timestamp of the root message.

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

### type

```ts
type: "canvas_message_unfurl";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:827

#### Description

The type of object; in this case, "canvas_message_unfurl".
