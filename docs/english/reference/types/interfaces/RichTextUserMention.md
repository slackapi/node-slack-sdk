[@slack/types](../index.md) / RichTextUserMention

# Interface: RichTextUserMention

Defined in: [block-kit/block-elements.ts:1136](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1136)

## Description

A user mention element for use in a rich text message.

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
type: "user";
```

Defined in: [block-kit/block-elements.ts:1140](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1140)

#### Description

The type of element. In this case `type` is always `user`.

***

### user\_id

```ts
user_id: string;
```

Defined in: [block-kit/block-elements.ts:1144](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1144)

#### Description

The encoded user ID, e.g. U1234ABCD.
