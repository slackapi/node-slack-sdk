[@slack/types](../index.md) / RichTextAttachmentMention

# Interface: RichTextAttachmentMention

Defined in: [block-kit/block-elements.ts:806](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L806)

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

Defined in: [block-kit/block-elements.ts:822](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L822)

#### Description

The app ID that produced the unfurl. Used to fetch the app's profile for use in rendering.

***

### channel\_id?

```ts
channel_id?: string;
```

Defined in: [block-kit/block-elements.ts:835](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L835)

#### Description

The encoded channel ID where this attachment lives.

***

### entity\_id?

```ts
entity_id?: string;
```

Defined in: [block-kit/block-elements.ts:826](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L826)

#### Description

The Work Object entity ID when the attachment is a Work Object.

***

### full\_size\_preview\_enabled?

```ts
full_size_preview_enabled?: boolean;
```

Defined in: [block-kit/block-elements.ts:843](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L843)

#### Description

Whether the work object supports full size preview.

***

### icon\_name?

```ts
icon_name?: string;
```

Defined in: [block-kit/block-elements.ts:848](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L848)

#### Description

An optional icon name identifier for the attachment (e.g., sf-account, sf-record, sf-list for
Salesforce attachments).

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: [block-kit/block-elements.ts:831](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L831)

#### Description

An optional override of the icon URL. This will typically be used for adding the Work Object product
icon, which can be different from the app's icon.

***

### product\_name?

```ts
product_name?: string;
```

Defined in: [block-kit/block-elements.ts:858](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L858)

#### Description

The product name for the Work Object (e.g., Google Docs, Google Sheets). Used to determine
per-product click behavior preferences when the attachment is not available.

***

### reference\_object\_type?

```ts
reference_object_type?: string;
```

Defined in: [block-kit/block-elements.ts:853](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L853)

#### Description

An optional type identifier for the referenced object (e.g., list_view, record for Salesforce
attachments).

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

### text?

```ts
text?: string;
```

Defined in: [block-kit/block-elements.ts:818](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L818)

#### Description

Fallback text if attachment not found.

***

### ts?

```ts
ts?: string;
```

Defined in: [block-kit/block-elements.ts:839](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L839)

#### Description

The encoded message timestamp where this attachment lives.

***

### type

```ts
type: "attachment_mention";
```

Defined in: [block-kit/block-elements.ts:810](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L810)

#### Description

The type of object; in this case, "attachment_mention".

***

### url

```ts
url: string;
```

Defined in: [block-kit/block-elements.ts:814](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L814)

#### Description

The URL of the app attachment or entity to reference.
