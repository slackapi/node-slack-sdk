[@slack/types](../index.md) / RichTextBroadcastMention

# Interface: RichTextBroadcastMention

Defined in: [block-kit/block-elements.ts:864](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L864)

## Description

A broadcast mention element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### range

```ts
range: "here" | "channel" | "everyone";
```

Defined in: [block-kit/block-elements.ts:872](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L872)

#### Description

The range of the broadcast; can be one of `here`, `channel` and `everyone`.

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
type: "broadcast";
```

Defined in: [block-kit/block-elements.ts:868](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L868)

#### Description

The type of element. In this case `type` is always `broadcast`.
