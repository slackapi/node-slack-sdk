[@slack/types](../index.md) / RichTextCanvasMessageUnfurl

# Interface: RichTextCanvasMessageUnfurl

Defined in: [block-kit/block-elements.ts:918](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L918)

## Description

Renders as an inline preview of a message inside a canvas message.

## See

[Canvas message unfurl element reference](https://docs.slack.dev/reference/block-kit/block-elements/canvas-message-unfurl-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### root\_message\_channel

```ts
root_message_channel: string;
```

Defined in: [block-kit/block-elements.ts:930](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L930)

#### Description

The channel the root message was posted in.

***

### root\_message\_ts

```ts
root_message_ts: string;
```

Defined in: [block-kit/block-elements.ts:926](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L926)

#### Description

The timestamp of the root message.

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

### type

```ts
type: "canvas_message_unfurl";
```

Defined in: [block-kit/block-elements.ts:922](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L922)

#### Description

The type of object; in this case, "canvas_message_unfurl".
