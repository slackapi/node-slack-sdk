[@slack/web-api](../index.md) / RichTextWorkflowMention

# Interface: RichTextWorkflowMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1331

## Description

Renders as a link to a workflow.

## See

[Workflow mention element reference](https://docs.slack.dev/reference/block-kit/block-elements/workflow-mention-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### channel\_id?

```ts
channel_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1355

#### Description

The encoded channel ID where this workflow mention lives.

***

### function\_trigger\_id

```ts
function_trigger_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1343

#### Description

The ID of the function trigger for the workflow.

***

### style?

```ts
style?: RichTextStyle;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:97

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text

```ts
text: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1347

#### Description

The display text for the workflow link.

***

### ts?

```ts
ts?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1359

#### Description

The encoded message timestamp where this workflow mention lives.

***

### type

```ts
type: "workflow_mention";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1335

#### Description

The type of object; in this case, "workflow_mention".

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1351

#### Description

URL of the workflow.

***

### workflow\_id

```ts
workflow_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1339

#### Description

The ID of the workflow to link to.
