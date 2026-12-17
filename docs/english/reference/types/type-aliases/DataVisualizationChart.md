[@slack/types](../index.md) / DataVisualizationChart

# Type Alias: DataVisualizationChart

```ts
type DataVisualizationChart = 
  | DataVisualizationPieChart
  | DataVisualizationBarChart
  | DataVisualizationAreaChart
  | DataVisualizationLineChart;
```

Defined in: [block-kit/blocks.ts:527](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L527)

## Description

The chart-specific payload of a [DataVisualizationBlock](../interfaces/DataVisualizationBlock.md): a pie, bar, area, or line chart.
