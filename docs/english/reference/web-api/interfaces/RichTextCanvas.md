[@slack/web-api](../index.md) / RichTextCanvas

# Interface: RichTextCanvas

Defined in: packages/types/dist/block-kit/block-elements.d.ts:785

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:793

#### Description

The ID of the canvas to link to.

***

### hide\_title?

```ts
hide_title?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:801

#### Description

Whether the title should be hidden.

***

### is\_skill\_invocation?

```ts
is_skill_invocation?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:817

#### Description

True when this canvas element was inserted as a skill invocation.

***

### label?

```ts
label?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:797

#### Description

What the canvas is labeled.

***

### section\_id?

```ts
section_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:805

#### Description

The section ID.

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:809

#### Description

Title of the canvas.

***

### type

```ts
type: "canvas";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:789

#### Description

The type of object; in this case, "canvas".

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:813

#### Description

URL of the canvas.
