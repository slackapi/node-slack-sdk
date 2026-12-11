[@slack/web-api](../index.md) / DataVisualizationAxisConfig

# Interface: DataVisualizationAxisConfig

Defined in: packages/types/dist/block-kit/blocks.d.ts:333

## Description

Axis configuration for a bar, area, or line [DataVisualizationBlock](DataVisualizationBlock.md) chart.

## See

[Data visualization block reference](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block).

## Properties

### categories

```ts
categories: string[];
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:338

#### Description

Category labels for the x-axis. Defines valid labels and their left-to-right display order. Each
category label has a maximum of 20 characters.

***

### x\_label?

```ts
x_label?: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:342

#### Description

Descriptive title displayed below the x-axis (e.g., "Time of Day"). Maximum of 50 characters.

***

### y\_label?

```ts
y_label?: string;
```

Defined in: packages/types/dist/block-kit/blocks.d.ts:346

#### Description

Descriptive title displayed beside the y-axis (e.g., "Latency (ms)"). Maximum of 50 characters.
