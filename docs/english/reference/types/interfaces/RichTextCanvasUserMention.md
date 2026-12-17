[@slack/types](../index.md) / RichTextCanvasUserMention

# Interface: RichTextCanvasUserMention

Defined in: [block-kit/block-elements.ts:937](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L937)

## Description

Renders as a user mention in canvas content.

## See

[Canvas user mention element reference](https://docs.slack.dev/reference/block-kit/block-elements/canvas-user-mention-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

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

### thread\_id?

```ts
thread_id?: string;
```

Defined in: [block-kit/block-elements.ts:949](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L949)

#### Description

The ID of the thread.

***

### type

```ts
type: "canvas_user_mention";
```

Defined in: [block-kit/block-elements.ts:941](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L941)

#### Description

The type of object; in this case, "canvas_user_mention".

***

### user\_id

```ts
user_id: string;
```

Defined in: [block-kit/block-elements.ts:945](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L945)

#### Description

The ID of the user to mention within canvas content.
