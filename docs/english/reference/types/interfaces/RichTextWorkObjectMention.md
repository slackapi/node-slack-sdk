[@slack/types](../index.md) / RichTextWorkObjectMention

# Interface: RichTextWorkObjectMention

Defined in: [block-kit/block-elements.ts:1417](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1417)

## Description

Renders as a Work Object reference.

## See

[Work object mention element reference](https://docs.slack.dev/reference/block-kit/block-elements/work-object-mention-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### app\_id

```ts
app_id: string;
```

Defined in: [block-kit/block-elements.ts:1429](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1429)

#### Description

The ID of the app associated with the Work Object.

***

### entity\_id

```ts
entity_id: string;
```

Defined in: [block-kit/block-elements.ts:1425](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1425)

#### Description

The ID of the Work Object entity.

***

### full\_size\_preview\_enabled?

```ts
full_size_preview_enabled?: boolean;
```

Defined in: [block-kit/block-elements.ts:1445](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1445)

#### Description

Whether the Work Object supports full size preview.

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: [block-kit/block-elements.ts:1441](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1441)

#### Description

Optional product icon URL for the Work Object.

***

### product\_name?

```ts
product_name?: string;
```

Defined in: [block-kit/block-elements.ts:1449](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1449)

#### Description

The product name for the Work Object. Used to determine per-product click behavior preferences.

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

Defined in: [block-kit/block-elements.ts:1433](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1433)

#### Description

The display text for the Work Object reference.

***

### type

```ts
type: "work_object_mention";
```

Defined in: [block-kit/block-elements.ts:1421](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1421)

#### Description

The type of object; in this case, "work_object_mention".

***

### url

```ts
url: string;
```

Defined in: [block-kit/block-elements.ts:1437](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1437)

#### Description

The URL of the Work Object.
