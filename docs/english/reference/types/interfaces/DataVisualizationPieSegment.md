[@slack/types](../index.md) / DataVisualizationPieSegment

# Interface: DataVisualizationPieSegment

Defined in: [block-kit/blocks.ts:385](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L385)

## Description

A single slice of a DataVisualizationPieChart.

## See

[Data visualization block reference](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block).

## Properties

### label

```ts
label: string;
```

Defined in: [block-kit/blocks.ts:389](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L389)

#### Description

Display name for this slice, shown in the legend and on hover. Maximum of 20 characters.

***

### value

```ts
value: number;
```

Defined in: [block-kit/blocks.ts:394](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L394)

#### Description

Numeric weight of this slice. Must be greater than 0. Rendered percentage is the value divided by
the sum of all segment values.
