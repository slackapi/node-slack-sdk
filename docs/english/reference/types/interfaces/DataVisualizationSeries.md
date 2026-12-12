[@slack/types](../index.md) / DataVisualizationSeries

# Interface: DataVisualizationSeries

Defined in: [block-kit/blocks.ts:417](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L417)

## Description

A series of data points displayed in a bar, area, or line [DataVisualizationBlock](DataVisualizationBlock.md) chart.

## See

[Data visualization block reference](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block).

## Properties

### data

```ts
data: DataVisualizationDataPoint[];
```

Defined in: [block-kit/blocks.ts:427](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L427)

#### Description

Ordered data points. Min 1, max 20. Must contain exactly one entry for every label in
`axis_config.categories`.

***

### name

```ts
name: string;
```

Defined in: [block-kit/blocks.ts:422](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L422)

#### Description

Human-readable identifier displayed in the chart legend. Must be unique across all series in the
same chart. Maximum 20 characters.
