[@slack/web-api](../index.md) / DataVisualizationSeries

# Interface: DataVisualizationSeries

Defined in: packages/types/dist/block-kit/blocks.d.ts:317

## Description

A series of data points displayed in a bar, area, or line [DataVisualizationBlock](DataVisualizationBlock.md) chart.

## See

[Data visualization block reference](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block).

## Properties

### data

```ts
data: DataVisualizationDataPoint[];
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:327

#### Description

Ordered data points. Min 1, max 20. Must contain exactly one entry for every label in
`axis_config.categories`.

***

### name

```ts
name: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:322

#### Description

Human-readable identifier displayed in the chart legend. Must be unique across all series in the
same chart. Maximum 20 characters.
