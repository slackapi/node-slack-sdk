[@slack/web-api](../index.md) / RichTextChannelMention

# Interface: RichTextChannelMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1001

## Description

A channel mention element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### channel\_id

```ts
channel_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1009

#### Description

The encoded channel ID, e.g. C1234ABCD.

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

### type

```ts
type: "channel";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1005

#### Description

The type of element. In this case `type` is always `channel`.
