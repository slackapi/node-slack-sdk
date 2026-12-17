[@slack/types](../index.md) / RichTextWorkflowMention

# Interface: RichTextWorkflowMention

Defined in: [block-kit/block-elements.ts:1456](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1456)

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

Defined in: [block-kit/block-elements.ts:1480](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1480)

#### Description

The encoded channel ID where this workflow mention lives.

***

### function\_trigger\_id

```ts
function_trigger_id: string;
```

Defined in: [block-kit/block-elements.ts:1468](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1468)

#### Description

The ID of the function trigger for the workflow.

***

### style?

```ts
style?: RichTextStyle;
```

Defined in: [block-kit/extensions.ts:109](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L109)

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text

```ts
text: string;
```

Defined in: [block-kit/block-elements.ts:1472](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1472)

#### Description

The display text for the workflow link.

***

### ts?

```ts
ts?: string;
```

Defined in: [block-kit/block-elements.ts:1484](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1484)

#### Description

The encoded message timestamp where this workflow mention lives.

***

### type

```ts
type: "workflow_mention";
```

Defined in: [block-kit/block-elements.ts:1460](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1460)

#### Description

The type of object; in this case, "workflow_mention".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:1476](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1476)

#### Description

URL of the workflow.

***

### workflow\_id

```ts
workflow_id: string;
```

Defined in: [block-kit/block-elements.ts:1464](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1464)

#### Description

The ID of the workflow to link to.
