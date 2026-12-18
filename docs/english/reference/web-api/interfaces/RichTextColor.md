[@slack/web-api](../index.md) / RichTextColor

# Interface: RichTextColor

Defined in: packages/types/dist/block-kit/block-elements.d.ts:995

## Description

A hex color element for use in a rich text message.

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

### type

```ts
type: "color";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:999

#### Description

The type of element. In this case `type` is always `color`.

***

### value

```ts
value: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1003

#### Description

The hex value for the color.
