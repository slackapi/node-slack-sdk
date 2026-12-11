[@slack/web-api](../index.md) / ActionCellElement

# Interface: ActionCellElement

Defined in: packages/types/dist/block-kit/composition-objects.d.ts:166

## Description

Defines a data table cell containing a button element.

## See

[Action cell reference](https://docs.slack.dev/reference/block-kit/blocks/data-table-block#schema-action-cell).

## Properties

### element

```ts
element: Button;
```

Defined in: packages/types/dist/block-kit/composition-objects.d.ts:174

#### Description

A button element.

***

### fallback?

```ts
fallback?: 
  | RawTextElement
  | RawNumberElement;
```

Defined in: packages/types/dist/block-kit/composition-objects.d.ts:179

#### Description

A `raw_text` or `raw_number` cell that displays in place of the button on clients that don't support
action cells.

***

### type

```ts
type: "action_cell";
```

Defined in: packages/types/dist/block-kit/composition-objects.d.ts:170

#### Description

The type of cell. In this case `type` is always `action_cell`.
