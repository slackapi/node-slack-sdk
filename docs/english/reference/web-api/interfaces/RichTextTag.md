[@slack/web-api](../index.md) / RichTextTag

# Interface: RichTextTag

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1218

## Description

Renders as a colored tag or pill.

## See

[Tag element reference](https://docs.slack.dev/reference/block-kit/block-elements/tag-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### color?

```ts
color?: RichTextTagColor;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1231

#### Description

The color of the tag. The options for this value are: "gray", "brown", "purple", "indigo", "blue",
"green", "yellow", "orange", "red".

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

### text

```ts
text: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1226

#### Description

The text displayed in the tag.

***

### type

```ts
type: "tag";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1222

#### Description

The type of object; in this case, "tag".
