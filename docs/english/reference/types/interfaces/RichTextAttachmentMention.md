[@slack/types](../index.md) / RichTextAttachmentMention

# Interface: RichTextAttachmentMention

Defined in: [block-kit/block-elements.ts:813](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L813)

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

Defined in: [block-kit/block-elements.ts:829](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L829)

#### Description

The app ID that produced the unfurl. Used to fetch the app's profile for use in rendering.

***

### channel\_id?

```ts
channel_id?: string;
```

Defined in: [block-kit/block-elements.ts:842](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L842)

#### Description

The encoded channel ID where this attachment lives.

***

### entity\_id?

```ts
entity_id?: string;
```

Defined in: [block-kit/block-elements.ts:833](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L833)

#### Description

The Work Object entity ID when the attachment is a Work Object.

***

### full\_size\_preview\_enabled?

```ts
full_size_preview_enabled?: boolean;
```

Defined in: [block-kit/block-elements.ts:850](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L850)

#### Description

Whether the work object supports full size preview.

***

### icon\_name?

```ts
icon_name?: string;
```

Defined in: [block-kit/block-elements.ts:855](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L855)

#### Description

An optional icon name identifier for the attachment (e.g., sf-account, sf-record, sf-list for
Salesforce attachments).

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: [block-kit/block-elements.ts:838](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L838)

#### Description

An optional override of the icon URL. This will typically be used for adding the Work Object product
icon, which can be different from the app's icon.

***

### product\_name?

```ts
product_name?: string;
```

Defined in: [block-kit/block-elements.ts:865](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L865)

#### Description

The product name for the Work Object (e.g., Google Docs, Google Sheets). Used to determine
per-product click behavior preferences when the attachment is not available.

***

### reference\_object\_type?

```ts
reference_object_type?: string;
```

Defined in: [block-kit/block-elements.ts:860](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L860)

#### Description

An optional type identifier for the referenced object (e.g., list_view, record for Salesforce
attachments).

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

### text?

```ts
text?: string;
```

Defined in: [block-kit/block-elements.ts:825](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L825)

#### Description

Fallback text if attachment not found.

***

### ts?

```ts
ts?: string;
```

Defined in: [block-kit/block-elements.ts:846](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L846)

#### Description

The encoded message timestamp where this attachment lives.

***

### type

```ts
type: "attachment_mention";
```

Defined in: [block-kit/block-elements.ts:817](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L817)

#### Description

The type of object; in this case, "attachment_mention".

***

### url

```ts
url: string;
```

Defined in: [block-kit/block-elements.ts:821](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L821)

#### Description

The URL of the app attachment or entity to reference.
