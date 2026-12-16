[@slack/types](../index.md) / RichTextListRecord

# Interface: RichTextListRecord

Defined in: [block-kit/block-elements.ts:1243](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1243)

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

Defined in: [block-kit/block-elements.ts:1251](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1251)

#### Description

The ID of the Slack list record to link to.

***

### record\_id?

```ts
record_id?: string;
```

Defined in: [block-kit/block-elements.ts:1255](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1255)

#### Description

The record ID.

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

Defined in: [block-kit/block-elements.ts:1263](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1263)

#### Description

Title of the list record.

***

### type

```ts
type: "list_record";
```

Defined in: [block-kit/block-elements.ts:1247](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1247)

#### Description

The type of object; in this case, "list_record".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:1267](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1267)

#### Description

URL of the list record.

***

### view\_id?

```ts
view_id?: string;
```

Defined in: [block-kit/block-elements.ts:1259](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1259)

#### Description

View ID of the list record.
