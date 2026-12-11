[@slack/web-api](../index.md) / RichTextAttachmentMention

# Interface: RichTextAttachmentMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:714

## Description

Renders as a rich app attachment or entity reference.

## See

[Attachment mention element reference](https://docs.slack.dev/reference/block-kit/block-elements/attachment-mention-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### app\_id?

```ts
app_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:730

#### Description

The app ID that produced the unfurl. Used to fetch the app's profile for use in rendering.

***

### channel\_id?

```ts
channel_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:743

#### Description

The encoded channel ID where this attachment lives.

***

### entity\_id?

```ts
entity_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:734

#### Description

The Work Object entity ID when the attachment is a Work Object.

***

### full\_size\_preview\_enabled?

```ts
full_size_preview_enabled?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:751

#### Description

Whether the work object supports full size preview.

***

### icon\_name?

```ts
icon_name?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:756

#### Description

An optional icon name identifier for the attachment (e.g., sf-account, sf-record, sf-list for
Salesforce attachments).

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:739

#### Description

An optional override of the icon URL. This will typically be used for adding the Work Object product
icon, which can be different from the app's icon.

***

### product\_name?

```ts
product_name?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:766

#### Description

The product name for the Work Object (e.g., Google Docs, Google Sheets). Used to determine
per-product click behavior preferences when the attachment is not available.

***

### reference\_object\_type?

```ts
reference_object_type?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:761

#### Description

An optional type identifier for the referenced object (e.g., list_view, record for Salesforce
attachments).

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

### text?

```ts
text?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:726

#### Description

Fallback text if attachment not found.

***

### ts?

```ts
ts?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:747

#### Description

The encoded message timestamp where this attachment lives.

***

### type

```ts
type: "attachment_mention";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:718

#### Description

The type of object; in this case, "attachment_mention".

***

### url

```ts
url: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:722

#### Description

The URL of the app attachment or entity to reference.
