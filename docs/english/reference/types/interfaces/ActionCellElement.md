[@slack/types](../index.md) / ActionCellElement

# Interface: ActionCellElement

Defined in: [block-kit/composition-objects.ts:182](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L182)

## Description

Defines a data table cell containing a button element.

## See

[Action cell reference](https://docs.slack.dev/reference/block-kit/blocks/data-table-block#schema-action-cell).

## Properties

### element

```ts
element: Button;
```

Defined in: [block-kit/composition-objects.ts:190](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L190)

#### Description

A button element.

***

### fallback?

```ts
fallback?: 
  | RawTextElement
  | RawNumberElement;
```

Defined in: [block-kit/composition-objects.ts:195](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L195)

#### Description

A `raw_text` or `raw_number` cell that displays in place of the button on clients that don't support
action cells.

***

### type

```ts
type: "action_cell";
```

Defined in: [block-kit/composition-objects.ts:186](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L186)

#### Description

The type of cell. In this case `type` is always `action_cell`.
