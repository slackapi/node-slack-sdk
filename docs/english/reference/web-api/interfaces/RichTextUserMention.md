[@slack/web-api](../index.md) / RichTextUserMention

# Interface: RichTextUserMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1031

## Description

A user mention element for use in a rich text message.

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
type: "user";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1035

#### Description

The type of element. In this case `type` is always `user`.

***

### user\_id

```ts
user_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1039

#### Description

The encoded user ID, e.g. U1234ABCD.
