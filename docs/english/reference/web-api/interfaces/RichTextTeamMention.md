[@slack/web-api](../index.md) / RichTextTeamMention

# Interface: RichTextTeamMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1005

## Description

A workspace or team mention element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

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

### team\_id

```ts
team_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1013

#### Description

The encoded team ID, e.g. T1234ABCD.

***

### type

```ts
type: "team";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1009

#### Description

The type of element. In this case `type` is always `team`.
