[@slack/types](../index.md) / RichTextUsergroupMention

# Interface: RichTextUsergroupMention

Defined in: [block-kit/block-elements.ts:1150](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1150)

## Description

A usergroup mention element for use in a rich text message.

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
type: "usergroup";
```

Defined in: [block-kit/block-elements.ts:1154](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1154)

#### Description

The type of element. In this case `type` is always `usergroup`.

***

### usergroup\_id

```ts
usergroup_id: string;
```

Defined in: [block-kit/block-elements.ts:1158](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1158)

#### Description

The encoded usergroup ID, e.g. S1234ABCD.
