[@slack/types](../index.md) / RichTextMessageMention

# Interface: RichTextMessageMention

Defined in: [block-kit/block-elements.ts:1074](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1074)

## Description

Renders as a link to a Slack message.

## See

[Message mention element reference](https://docs.slack.dev/reference/block-kit/block-elements/message-mention-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### author\_id?

```ts
author_id?: string;
```

Defined in: [block-kit/block-elements.ts:1090](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1090)

#### Description

ID of the author of the message.

***

### channel\_id

```ts
channel_id: string;
```

Defined in: [block-kit/block-elements.ts:1082](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1082)

#### Description

The ID of the channel containing the message.

***

### message\_ts

```ts
message_ts: string;
```

Defined in: [block-kit/block-elements.ts:1086](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1086)

#### Description

The timestamp of the message to link to.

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

Defined in: [block-kit/block-elements.ts:1098](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1098)

#### Description

Text representing the message.

***

### thread\_ts?

```ts
thread_ts?: string;
```

Defined in: [block-kit/block-elements.ts:1094](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1094)

#### Description

Timestamp of when the message mention occurred.

***

### type

```ts
type: "message_mention";
```

Defined in: [block-kit/block-elements.ts:1078](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1078)

#### Description

The type of object; in this case, "message_mention".

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/block-elements.ts:1102](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1102)

#### Description

URL of the message.
