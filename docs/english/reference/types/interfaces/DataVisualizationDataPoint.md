[@slack/types](../index.md) / DataVisualizationDataPoint

# Interface: DataVisualizationDataPoint

Defined in: [block-kit/blocks.ts:401](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L401)

## Description

A single data point within a [DataVisualizationSeries](DataVisualizationSeries.md).

## See

[Data visualization block reference](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block).

## Properties

### label

```ts
label: string;
```

Defined in: [block-kit/blocks.ts:406](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L406)

#### Description

The x-axis category this point belongs to. Must match one of the values in `axis_config.categories`.
Maximum of 20 characters.

***

### value

```ts
value: number;
```

Defined in: [block-kit/blocks.ts:410](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L410)

#### Description

Numeric y-axis value. Negative values are permitted.
