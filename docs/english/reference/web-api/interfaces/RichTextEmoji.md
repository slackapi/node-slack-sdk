[@slack/web-api](../index.md) / RichTextEmoji

# Interface: RichTextEmoji

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1066

## Description

An emoji element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### name

```ts
name: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1074

#### Description

Name of emoji, without colons or skin tones, e.g. `wave`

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
type: "emoji";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1070

#### Description

The type of element. In this case `type` is always `emoji`.

***

### unicode?

```ts
unicode?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1078

#### Description

Lowercase hexadecimal Unicode representation of a standard emoji (not for use with custom emoji).

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1082

#### Description

URL of emoji asset. Only used when sharing custom emoji across workspaces.
