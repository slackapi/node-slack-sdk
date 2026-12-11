[@slack/types](../index.md) / DataVisualizationBlock

# Interface: DataVisualizationBlock

Defined in: [block-kit/blocks.ts:537](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L537)

## Description

Displays a chart visualizing a dataset, such as a pie, bar, area, or line chart.

## See

[Data visualization block reference](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block).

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

### chart

```ts
chart: DataVisualizationChart;
```

Defined in: [block-kit/blocks.ts:549](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L549)

#### Description

The chart-specific payload. Must be one of the following: `pie`, `bar`, `area`, or `line`.

***

### title

```ts
title: string;
```

Defined in: [block-kit/blocks.ts:545](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L545)

#### Description

A short label displayed above the chart. Maximum 50 characters.

***

### type

```ts
type: "data_visualization";
```

Defined in: [block-kit/blocks.ts:541](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L541)

#### Description

The type of block. For a data visualization block, `type` is always `data_visualization`.

#### Overrides

[`Block`](Block.md).[`type`](Block.md#type)
