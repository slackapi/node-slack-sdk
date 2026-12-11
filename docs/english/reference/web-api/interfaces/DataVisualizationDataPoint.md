[@slack/web-api](../index.md) / DataVisualizationDataPoint

# Interface: DataVisualizationDataPoint

Defined in: packages/types/dist/block-kit/blocks.d.ts:302

## Description

A single data point within a [DataVisualizationSeries](DataVisualizationSeries.md).

## See

[Data visualization block reference](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block).

## Properties

### label

```ts
label: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:307

#### Description

The x-axis category this point belongs to. Must match one of the values in `axis_config.categories`.
Maximum of 20 characters.

***

### value

```ts
value: number;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:311

#### Description

Numeric y-axis value. Negative values are permitted.
