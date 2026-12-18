[@slack/types](../index.md) / RichTextText

# Interface: RichTextText

Defined in: [block-kit/block-elements.ts:1381](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1381)

## Description

A generic text element for use in a rich text message.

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

### text

```ts
text: string;
```

Defined in: [block-kit/block-elements.ts:1389](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1389)

#### Description

The text to render.

***

### type

```ts
type: "text";
```

Defined in: [block-kit/block-elements.ts:1385](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1385)

#### Description

The type of element. In this case `type` is always `text`.
