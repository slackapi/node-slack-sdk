[@slack/types](../index.md) / RichTextFile

# Interface: RichTextFile

Defined in: [block-kit/block-elements.ts:1201](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1201)

## Description

Renders as a link to a Slack file.

## See

[File element reference](https://docs.slack.dev/reference/block-kit/block-elements/file-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### file\_id

```ts
file_id: string;
```

Defined in: [block-kit/block-elements.ts:1209](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1209)

#### Description

The ID of the file to link to.

***

### is\_skill\_invocation?

```ts
is_skill_invocation?: boolean;
```

Defined in: [block-kit/block-elements.ts:1221](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1221)

#### Description

Indicates whether this file element was inserted as a skill invocation.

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

Defined in: [block-kit/block-elements.ts:1213](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1213)

#### Description

Title of the file.

***

### type

```ts
type: "file";
```

Defined in: [block-kit/block-elements.ts:1205](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1205)

#### Description

The type of object; in this case, "file".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:1217](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1217)

#### Description

URL of the file.
