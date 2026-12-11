[@slack/web-api](../index.md) / RichTextWorkflowMention

# Interface: RichTextWorkflowMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1096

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1120

#### Description

The encoded channel ID where this workflow mention lives.

***

### function\_trigger\_id

```ts
function_trigger_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1108

#### Description

The ID of the function trigger for the workflow.

***

### style?

```ts
style?: object;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:75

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1112

#### Description

The display text for the workflow link.

***

### ts?

```ts
ts?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1124

#### Description

The encoded message timestamp where this workflow mention lives.

***

### type

```ts
type: "workflow_mention";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1100

#### Description

The type of object; in this case, "workflow_mention".

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1116

#### Description

URL of the workflow.

***

### workflow\_id

```ts
workflow_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1104

#### Description

The ID of the workflow to link to.
