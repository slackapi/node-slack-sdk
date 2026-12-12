[@slack/web-api](../index.md) / RichTextUsergroupMention

# Interface: RichTextUsergroupMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1044

## Description

A usergroup mention element for use in a rich text message.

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

### type

```ts
type: "usergroup";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1048

#### Description

The type of element. In this case `type` is always `usergroup`.

***

### usergroup\_id

```ts
usergroup_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1052

#### Description

The encoded usergroup ID, e.g. S1234ABCD.
