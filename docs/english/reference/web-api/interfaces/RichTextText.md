[@slack/web-api](../index.md) / RichTextText

# Interface: RichTextText

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1018

## Description

A generic text element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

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

### text

```ts
text: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1026

#### Description

The text to render.

***

### type

```ts
type: "text";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1022

#### Description

The type of element. In this case `type` is always `text`.
