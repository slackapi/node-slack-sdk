[@slack/web-api](../index.md) / RichTextLink

# Interface: RichTextLink

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1106

## Description

A link element for use in a rich text message.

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

### text?

```ts
text?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1114

#### Description

The text to link.

***

### type

```ts
type: "link";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1110

#### Description

The type of element. In this case `type` is always `link`.

***

### unsafe?

```ts
unsafe?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1118

#### Description

TODO: ?

***

### url

```ts
url: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1122

#### Description

URL to link to.
