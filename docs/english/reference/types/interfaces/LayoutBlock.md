[@slack/types](../index.md) / LayoutBlock

# Interface: LayoutBlock

Defined in: [block-kit/blocks.ts:712](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L712)

## Description

Arranges other blocks into a grid of rows and side-by-side items.

## See

[Layout block reference](https://docs.slack.dev/reference/block-kit/blocks/layout-block).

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

### fallback?

```ts
fallback?: (
  | RichTextBlock
  | ContextBlock
  | DividerBlock
  | HeaderBlock
  | ImageBlock
  | SectionBlock
  | TableBlock
  | VideoBlock)[];
```

Defined in: [block-kit/blocks.ts:740](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L740)

#### Description

Stable top-level blocks rendered by clients that don't support layout blocks. Optional on input;
always present on output, as an empty array when you supply none.

***

### grid\_lines?

```ts
grid_lines?: "none" | "rows" | "outer";
```

Defined in: [block-kit/blocks.ts:735](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L735)

#### Description

One of `none` (default), `rows`, or `outer`. Refer to how items share space.

***

### is\_label\_visible?

```ts
is_label_visible?: boolean;
```

Defined in: [block-kit/blocks.ts:731](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L731)

#### Description

When set to `true`, renders the `label` as bold text above the grid. Defaults to `false`.

***

### label

```ts
label: string;
```

Defined in: [block-kit/blocks.ts:723](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L723)

#### Description

Describes the layout block. Maximum 150 characters. Shown above the grid only when
`is_label_visible` is `true`, and carries no heading semantics. A layout block's contribution to the enclosing
surface's block and character limits includes its `label` plus every nested child block, so a dense layout
consumes proportionally more of the surface budget. Refer to accessibility considerations.

***

### rows

```ts
rows: LayoutRow[];
```

Defined in: [block-kit/blocks.ts:727](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L727)

#### Description

Array of layout row objects. Minimum 1, maximum 5.

***

### type

```ts
type: "layout";
```

Defined in: [block-kit/blocks.ts:716](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L716)

#### Description

The type of block. For a layout block, `type` is always `layout`.

#### Overrides

[`Block`](Block.md).[`type`](Block.md#type)
