[@slack/types](../index.md) / RichTextTeamMention

# Interface: RichTextTeamMention

Defined in: [block-kit/block-elements.ts:1108](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1108)

## Description

A workspace or team mention element for use in a rich text message.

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

### team\_id

```ts
team_id: string;
```

Defined in: [block-kit/block-elements.ts:1116](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1116)

#### Description

The encoded team ID, e.g. T1234ABCD.

***

### type

```ts
type: "team";
```

Defined in: [block-kit/block-elements.ts:1112](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1112)

#### Description

The type of element. In this case `type` is always `team`.
