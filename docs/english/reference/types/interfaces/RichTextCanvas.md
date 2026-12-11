[@slack/types](../index.md) / RichTextCanvas

# Interface: RichTextCanvas

Defined in: [block-kit/block-elements.ts:879](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L879)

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

Defined in: [block-kit/block-elements.ts:887](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L887)

#### Description

The ID of the canvas to link to.

***

### hide\_title?

```ts
hide_title?: boolean;
```

Defined in: [block-kit/block-elements.ts:895](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L895)

#### Description

Whether the title should be hidden.

***

### is\_skill\_invocation?

```ts
is_skill_invocation?: boolean;
```

Defined in: [block-kit/block-elements.ts:911](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L911)

#### Description

True when this canvas element was inserted as a skill invocation.

***

### label?

```ts
label?: string;
```

Defined in: [block-kit/block-elements.ts:891](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L891)

#### Description

What the canvas is labeled.

***

### section\_id?

```ts
section_id?: string;
```

Defined in: [block-kit/block-elements.ts:899](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L899)

#### Description

The section ID.

***

### style?

```ts
style?: object;
```

Defined in: [block-kit/extensions.ts:86](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L86)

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

Defined in: [block-kit/block-elements.ts:903](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L903)

#### Description

Title of the canvas.

***

### type

```ts
type: "canvas";
```

Defined in: [block-kit/block-elements.ts:883](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L883)

#### Description

The type of object; in this case, "canvas".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:907](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L907)

#### Description

URL of the canvas.
