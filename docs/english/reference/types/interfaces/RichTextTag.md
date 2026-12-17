[@slack/types](../index.md) / RichTextTag

# Interface: RichTextTag

Defined in: [block-kit/block-elements.ts:1336](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1336)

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

Defined in: [block-kit/block-elements.ts:1349](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1349)

#### Description

The color of the tag. The options for this value are: "gray", "brown", "purple", "indigo", "blue",
"green", "yellow", "orange", "red".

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

### text

```ts
text: string;
```

Defined in: [block-kit/block-elements.ts:1344](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1344)

#### Description

The text displayed in the tag.

***

### type

```ts
type: "tag";
```

Defined in: [block-kit/block-elements.ts:1340](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1340)

#### Description

The type of object; in this case, "tag".
