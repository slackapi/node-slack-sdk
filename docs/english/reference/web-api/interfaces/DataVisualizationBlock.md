[@slack/web-api](../index.md) / DataVisualizationBlock

# Interface: DataVisualizationBlock

Defined in: packages/types/dist/block-kit/blocks.d.ts:426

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

### chart

```ts
chart: DataVisualizationChart;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:438

#### Description

The chart-specific payload. Must be one of the following: `pie`, `bar`, `area`, or `line`.

***

### title

```ts
title: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:434

#### Description

A short label displayed above the chart. Maximum 50 characters.

***

### type

```ts
type: "data_visualization";
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:430

#### Description

The type of block. For a data visualization block, `type` is always `data_visualization`.

#### Overrides

[`Block`](Block.md).[`type`](Block.md#type)
