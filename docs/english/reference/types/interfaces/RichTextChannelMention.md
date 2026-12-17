[@slack/types](../index.md) / RichTextChannelMention

# Interface: RichTextChannelMention

Defined in: [block-kit/block-elements.ts:1111](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1111)

## Description

A channel mention element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### channel\_id

```ts
channel_id: string;
```

Defined in: [block-kit/block-elements.ts:1119](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1119)

#### Description

The encoded channel ID, e.g. C1234ABCD.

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

### type

```ts
type: "channel";
```

Defined in: [block-kit/block-elements.ts:1115](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1115)

#### Description

The type of element. In this case `type` is always `channel`.
