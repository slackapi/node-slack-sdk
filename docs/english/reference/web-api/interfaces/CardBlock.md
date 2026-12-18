[@slack/web-api](../index.md) / CardBlock

# Interface: CardBlock

Defined in: packages/types/dist/block-kit/blocks.d.ts:143

## Description

Displays content in a card. At least one of `hero_image`, `title`, `actions`, or `body` must be provided.

## See

[Card block reference](https://docs.slack.dev/reference/block-kit/blocks/card-block).

## Extends

- [`Block`](Block.md)

## Properties

### actions?

```ts
actions?: Button[];
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:174

#### Description

An array of [Button](Button.md) elements displayed at the bottom of the card.

***

### block\_id?

```ts
block_id?: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:15

#### Description

A string acting as a unique identifier for a block. If not specified, a `block_id` will be generated.
You can use this `block_id` when you receive an interaction payload to
[identify the source of the action](https://docs.slack.dev/interactivity/handling-user-interaction#payloads).
Maximum length for this field is 255 characters. `block_id` should be unique for each message and each iteration of
a message. If a message is updated, use a new `block_id`.

#### Inherited from

[`Block`](Block.md).[`block_id`](Block.md#block_id)

***

### body?

```ts
body?: MrkdwnElement;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:170

#### Description

The body text of the card in the form of a [MrkdwnElement](MrkdwnElement.md).
Maximum length for the text in this field is 200 characters.

***

### hero\_image?

```ts
hero_image?: ImageElement;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:151

#### Description

A top banner image for the card in the form of an [ImageElement](../type-aliases/ImageElement.md).

***

### icon?

```ts
icon?: ImageElement;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:155

#### Description

A small icon displayed next to the title and subtitle in the form of an [ImageElement](../type-aliases/ImageElement.md).

***

### slack\_icon?

```ts
slack_icon?: SlackIcon;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:179

#### Description

A Slack icon to be rendered next to the card's title and subtitle. Mutually exclusive with `icon`,
that is, only one of `icon` & `slack_icon` can be present as they render in the same location on the card.

***

### subtext?

```ts
subtext?: TextObject;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:184

#### Description

Text shown below the body of the card, as a [TextObject](../type-aliases/TextObject.md) using `plain_text` or `mrkdwn`
formatting. Maximum length for the text in this field is 200 characters.

***

### subtitle?

```ts
subtitle?: MrkdwnElement;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:165

#### Description

The subtitle of the card in the form of a [MrkdwnElement](MrkdwnElement.md).
Maximum length for the text in this field is 150 characters.

***

### title?

```ts
title?: MrkdwnElement;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:160

#### Description

The title of the card in the form of a [MrkdwnElement](MrkdwnElement.md).
Maximum length for the text in this field is 150 characters.

***

### type

```ts
type: "card";
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:147

#### Description

The type of block. For a card block, `type` is always `card`.

#### Overrides

[`Block`](Block.md).[`type`](Block.md#type)
