[@slack/types](../index.md) / RichTextWorkflowMention

# Interface: RichTextWorkflowMention

Defined in: [block-kit/block-elements.ts:1204](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1204)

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

Defined in: [block-kit/block-elements.ts:1228](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1228)

#### Description

The encoded channel ID where this workflow mention lives.

***

### function\_trigger\_id

```ts
function_trigger_id: string;
```

Defined in: [block-kit/block-elements.ts:1216](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1216)

#### Description

The ID of the function trigger for the workflow.

***

### style?

```ts
style?: object;
```

Defined in: [block-kit/extensions.ts:86](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L86)

#### bold?

```ts
bold?: boolean;
```

##### Description

When `true`, boldens the text in this element. Defaults to `false`.

#### code?

```ts
code?: boolean;
```

##### Description

When `true`, the text is preformatted in an inline code style. Defaults to `false.

#### italic?

```ts
italic?: boolean;
```

##### Description

When `true`, italicizes the text in this element. Defaults to `false`.

#### strike?

```ts
strike?: boolean;
```

##### Description

When `true`, strikes through the text in this element. Defaults to `false`.

#### underline?

```ts
underline?: boolean;
```

##### Description

When `true`, underlines the text in this element. Defaults to `false`.

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text

```ts
text: string;
```

Defined in: [block-kit/block-elements.ts:1220](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1220)

#### Description

The display text for the workflow link.

***

### ts?

```ts
ts?: string;
```

Defined in: [block-kit/block-elements.ts:1232](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1232)

#### Description

The encoded message timestamp where this workflow mention lives.

***

### type

```ts
type: "workflow_mention";
```

Defined in: [block-kit/block-elements.ts:1208](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1208)

#### Description

The type of object; in this case, "workflow_mention".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:1224](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1224)

#### Description

URL of the workflow.

***

### workflow\_id

```ts
workflow_id: string;
```

Defined in: [block-kit/block-elements.ts:1212](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1212)

#### Description

The ID of the workflow to link to.
