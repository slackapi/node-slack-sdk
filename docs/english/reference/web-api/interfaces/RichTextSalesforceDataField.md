[@slack/web-api](../index.md) / RichTextSalesforceDataField

# Interface: RichTextSalesforceDataField

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1192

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1208

#### Description

The Salesforce field API name.

***

### salesforce\_field\_label?

```ts
salesforce_field_label?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1204

#### Description

The Salesforce field label.

***

### salesforce\_include\_field\_label?

```ts
salesforce_include_field_label?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1212

#### Description

When true, display the field label before the field value.

***

### salesforce\_record\_id

```ts
salesforce_record_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1200

#### Description

The ID of the Salesforce record to reference.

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

### type

```ts
type: "salesforce_data_field";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1196

#### Description

The type of object; in this case, "salesforce_data_field".
