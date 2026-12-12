[@slack/web-api](../index.md) / RichTextBroadcastMention

# Interface: RichTextBroadcastMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:771

## Description

A broadcast mention element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### range

```ts
range: "channel" | "here" | "everyone";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:779

#### Description

The range of the broadcast; can be one of `here`, `channel` and `everyone`.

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
type: "broadcast";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:775

#### Description

The type of element. In this case `type` is always `broadcast`.
