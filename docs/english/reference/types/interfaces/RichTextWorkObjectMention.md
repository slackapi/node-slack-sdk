[@slack/types](../index.md) / RichTextWorkObjectMention

# Interface: RichTextWorkObjectMention

Defined in: [block-kit/block-elements.ts:1165](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1165)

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

Defined in: [block-kit/block-elements.ts:1177](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1177)

#### Description

The ID of the app associated with the Work Object.

***

### entity\_id

```ts
entity_id: string;
```

Defined in: [block-kit/block-elements.ts:1173](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1173)

#### Description

The ID of the Work Object entity.

***

### full\_size\_preview\_enabled?

```ts
full_size_preview_enabled?: boolean;
```

Defined in: [block-kit/block-elements.ts:1193](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1193)

#### Description

Whether the Work Object supports full size preview.

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: [block-kit/block-elements.ts:1189](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1189)

#### Description

Optional product icon URL for the Work Object.

***

### product\_name?

```ts
product_name?: string;
```

Defined in: [block-kit/block-elements.ts:1197](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1197)

#### Description

The product name for the Work Object. Used to determine per-product click behavior preferences.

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

Defined in: [block-kit/block-elements.ts:1181](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1181)

#### Description

The display text for the Work Object reference.

***

### type

```ts
type: "work_object_mention";
```

Defined in: [block-kit/block-elements.ts:1169](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1169)

#### Description

The type of object; in this case, "work_object_mention".

***

### url

```ts
url: string;
```

Defined in: [block-kit/block-elements.ts:1185](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1185)

#### Description

The URL of the Work Object.
