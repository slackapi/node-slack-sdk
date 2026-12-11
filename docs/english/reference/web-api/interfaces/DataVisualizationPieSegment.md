[@slack/web-api](../index.md) / DataVisualizationPieSegment

# Interface: DataVisualizationPieSegment

Defined in: packages/types/dist/block-kit/blocks.d.ts:287

## Description

A single slice of a DataVisualizationPieChart.

## See

[Data visualization block reference](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block).

## Properties

### label

```ts
label: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:291

#### Description

Display name for this slice, shown in the legend and on hover. Maximum of 20 characters.

***

### value

```ts
value: number;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:296

#### Description

Numeric weight of this slice. Must be greater than 0. Rendered percentage is the value divided by
the sum of all segment values.
