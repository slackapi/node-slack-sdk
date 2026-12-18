[@slack/web-api](../index.md) / RichTextListRecord

# Interface: RichTextListRecord

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1135

## Description

Renders as a link to a Slack list record.

## See

[List record element reference](https://docs.slack.dev/reference/block-kit/block-elements/list-record-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### file\_id

```ts
file_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1143

#### Description

The ID of the Slack list record to link to.

***

### record\_id?

```ts
record_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1147

#### Description

The record ID.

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

### text?

```ts
text?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1155

#### Description

Title of the list record.

***

### type

```ts
type: "list_record";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1139

#### Description

The type of object; in this case, "list_record".

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1159

#### Description

URL of the list record.

***

### view\_id?

```ts
view_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1151

#### Description

View ID of the list record.
