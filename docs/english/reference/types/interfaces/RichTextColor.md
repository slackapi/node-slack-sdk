[@slack/types](../index.md) / RichTextColor

# Interface: RichTextColor

Defined in: [block-kit/block-elements.ts:1097](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1097)

## Description

A hex color element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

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

### type

```ts
type: "color";
```

Defined in: [block-kit/block-elements.ts:1101](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1101)

#### Description

The type of element. In this case `type` is always `color`.

***

### value

```ts
value: string;
```

Defined in: [block-kit/block-elements.ts:1105](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1105)

#### Description

The hex value for the color.
