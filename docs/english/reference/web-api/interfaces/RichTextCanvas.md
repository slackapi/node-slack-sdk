[@slack/web-api](../index.md) / RichTextCanvas

# Interface: RichTextCanvas

Defined in: packages/types/dist/block-kit/block-elements.d.ts:792

## Description

Renders as a link to a canvas.

## See

[Canvas element reference](https://docs.slack.dev/reference/block-kit/block-elements/canvas-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### file\_id

```ts
file_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:800

#### Description

The ID of the canvas to link to.

***

### hide\_title?

```ts
hide_title?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:808

#### Description

Whether the title should be hidden.

***

### is\_skill\_invocation?

```ts
is_skill_invocation?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:824

#### Description

True when this canvas element was inserted as a skill invocation.

***

### label?

```ts
label?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:804

#### Description

What the canvas is labeled.

***

### section\_id?

```ts
section_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:812

#### Description

The section ID.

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:816

#### Description

Title of the canvas.

***

### type

```ts
type: "canvas";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:796

#### Description

The type of object; in this case, "canvas".

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:820

#### Description

URL of the canvas.
