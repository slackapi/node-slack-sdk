[@slack/web-api](../index.md) / RichTextPreformatted

# Interface: RichTextPreformatted

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1179

## Description

A block of preformatted text within a rich text field.

## Extends

- [`RichTextBorderable`](RichTextBorderable.md)

## Properties

### border?

```ts
border?: 0 | 1;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:66

#### Description

Whether to render a quote-block-like border on the inline side of the list. `0` renders no border
while `1` renders a border.

#### Inherited from

[`RichTextBorderable`](RichTextBorderable.md).[`border`](RichTextBorderable.md#border)

***

### elements

```ts
elements: (RichTextLink | RichTextText)[];
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1187

#### Description

An array of either [RichTextLink](RichTextLink.md) or [RichTextText](RichTextText.md) comprising the preformatted text.

***

### language?

```ts
language?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1192

#### Description

The language of the code block, used for syntax highlighting (e.g., `"python"`, `"javascript"`,
`"json"`).

***

### type

```ts
type: "rich_text_preformatted";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1183

#### Description

The type of element. In this case `type` is always `rich_text_preformatted`.
