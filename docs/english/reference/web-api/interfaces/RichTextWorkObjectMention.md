[@slack/web-api](../index.md) / RichTextWorkObjectMention

# Interface: RichTextWorkObjectMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1058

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1070

#### Description

The ID of the app associated with the Work Object.

***

### entity\_id

```ts
entity_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1066

#### Description

The ID of the Work Object entity.

***

### full\_size\_preview\_enabled?

```ts
full_size_preview_enabled?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1086

#### Description

Whether the Work Object supports full size preview.

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1082

#### Description

Optional product icon URL for the Work Object.

***

### product\_name?

```ts
product_name?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1090

#### Description

The product name for the Work Object. Used to determine per-product click behavior preferences.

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

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1074

#### Description

The display text for the Work Object reference.

***

### type

```ts
type: "work_object_mention";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1062

#### Description

The type of object; in this case, "work_object_mention".

***

### url

```ts
url: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1078

#### Description

The URL of the Work Object.
