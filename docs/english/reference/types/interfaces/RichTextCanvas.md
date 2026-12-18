[@slack/types](../index.md) / RichTextCanvas

# Interface: RichTextCanvas

Defined in: [block-kit/block-elements.ts:886](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L886)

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

Defined in: [block-kit/block-elements.ts:894](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L894)

#### Description

The ID of the canvas to link to.

***

### hide\_title?

```ts
hide_title?: boolean;
```

Defined in: [block-kit/block-elements.ts:902](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L902)

#### Description

Whether the title should be hidden.

***

### is\_skill\_invocation?

```ts
is_skill_invocation?: boolean;
```

Defined in: [block-kit/block-elements.ts:918](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L918)

#### Description

True when this canvas element was inserted as a skill invocation.

***

### label?

```ts
label?: string;
```

Defined in: [block-kit/block-elements.ts:898](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L898)

#### Description

What the canvas is labeled.

***

### section\_id?

```ts
section_id?: string;
```

Defined in: [block-kit/block-elements.ts:906](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L906)

#### Description

The section ID.

***

### style?

```ts
style?: RichTextStyle;
```

Defined in: [block-kit/extensions.ts:109](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L109)

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text?

```ts
text?: string;
```

Defined in: [block-kit/block-elements.ts:910](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L910)

#### Description

Title of the canvas.

***

### type

```ts
type: "canvas";
```

Defined in: [block-kit/block-elements.ts:890](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L890)

#### Description

The type of object; in this case, "canvas".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:914](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L914)

#### Description

URL of the canvas.
