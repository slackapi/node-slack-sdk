[@slack/types](../index.md) / RichTextSalesforceDataField

# Interface: RichTextSalesforceDataField

Defined in: [block-kit/block-elements.ts:1316](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1316)

## Description

Renders as a Salesforce data field reference.

## See

[Salesforce data field element reference](https://docs.slack.dev/reference/block-kit/block-elements/salesforce-data-field-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### salesforce\_field\_api\_name?

```ts
salesforce_field_api_name?: string;
```

Defined in: [block-kit/block-elements.ts:1332](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1332)

#### Description

The Salesforce field API name.

***

### salesforce\_field\_label?

```ts
salesforce_field_label?: string;
```

Defined in: [block-kit/block-elements.ts:1328](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1328)

#### Description

The Salesforce field label.

***

### salesforce\_include\_field\_label?

```ts
salesforce_include_field_label?: boolean;
```

Defined in: [block-kit/block-elements.ts:1336](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1336)

#### Description

When true, display the field label before the field value.

***

### salesforce\_record\_id

```ts
salesforce_record_id: string;
```

Defined in: [block-kit/block-elements.ts:1324](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1324)

#### Description

The ID of the Salesforce record to reference.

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

### type

```ts
type: "salesforce_data_field";
```

Defined in: [block-kit/block-elements.ts:1320](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1320)

#### Description

The type of object; in this case, "salesforce_data_field".
