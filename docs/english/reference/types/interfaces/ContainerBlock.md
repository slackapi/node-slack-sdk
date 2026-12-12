[@slack/types](../index.md) / ContainerBlock

# Interface: ContainerBlock

Defined in: [block-kit/blocks.ts:279](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L279)

## Description

A general-purpose wrapper for grouping child blocks together, with a configurable size.

## See

[Container block reference](https://docs.slack.dev/reference/block-kit/blocks/container-block).

## Extends

- [`Block`](Block.md)

## Properties

### block\_id?

```ts
block_id?: string;
```

Defined in: [block-kit/blocks.ts:52](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L52)

#### Description

A string acting as a unique identifier for a block. If not specified, a `block_id` will be generated.
You can use this `block_id` when you receive an interaction payload to
[identify the source of the action](https://docs.slack.dev/interactivity/handling-user-interaction#payloads).
Maximum length for this field is 255 characters. `block_id` should be unique for each message and each iteration of
a message. If a message is updated, use a new `block_id`.

#### Inherited from

[`Block`](Block.md).[`block_id`](Block.md#block_id)

***

### child\_blocks

```ts
child_blocks: (
  | RichTextBlock
  | ActionsBlock
  | ContextBlock
  | DividerBlock
  | FileBlock
  | HeaderBlock
  | ImageBlock
  | InputBlock
  | LayoutBlock
  | SectionBlock
  | TableBlock
  | VideoBlock)[];
```

Defined in: [block-kit/blocks.ts:302](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L302)

#### Description

An array of child blocks. Maximum 10 blocks. Nesting layout and container blocks is limited to 2
levels of recursion.

***

### default\_collapsed?

```ts
default_collapsed?: boolean;
```

Defined in: [block-kit/blocks.ts:331](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L331)

#### Description

Whether the container is collapsed by default. Requires `is_collapsible` to be `true`. Defaults to `false`.

***

### has\_header\_divider?

```ts
has_header_divider?: boolean;
```

Defined in: [block-kit/blocks.ts:336](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L336)

#### Description

Whether to show a visible border separating header from content.
Only applies when `is_collapsible` is not `true`. Defaults to `false`.

***

### icon?

```ts
icon?: ImageElement;
```

Defined in: [block-kit/blocks.ts:323](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L323)

#### Description

An image element displayed alongside the title and subtitle.

***

### is\_collapsible?

```ts
is_collapsible?: boolean;
```

Defined in: [block-kit/blocks.ts:327](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L327)

#### Description

Whether the container can be collapsed. Defaults to `false`.

***

### rich\_text\_title?

```ts
rich_text_title?: RichTextBlock;
```

Defined in: [block-kit/blocks.ts:293](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L293)

#### Description

Rich text title for the container. Takes precedence over `title` if both are provided.
One of `title` or `rich_text_title` is required.

***

### subtitle?

```ts
subtitle?: TextObject;
```

Defined in: [block-kit/blocks.ts:297](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L297)

#### Description

Subtitle for the container in plain text or mrkdwn format. Maximum length is 150 characters.

***

### title?

```ts
title?: PlainTextElement;
```

Defined in: [block-kit/blocks.ts:288](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L288)

#### Description

Plain text title for the container. Maximum length is 150 characters.
One of `title` or `rich_text_title` is required.

***

### type

```ts
type: "container";
```

Defined in: [block-kit/blocks.ts:283](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L283)

#### Description

The type of block. For a container block, `type` is always `container`.

#### Overrides

[`Block`](Block.md).[`type`](Block.md#type)

***

### width?

```ts
width?: "narrow" | "standard" | "wide" | "full";
```

Defined in: [block-kit/blocks.ts:319](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L319)

#### Description

Controls the width of the container. Defaults to `"standard"`.
