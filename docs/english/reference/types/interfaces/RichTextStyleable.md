[@slack/types](../index.md) / RichTextStyleable

# Interface: RichTextStyleable

Defined in: [block-kit/extensions.ts:82](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L82)

## Description

For use styling Rich Text sub-elements.

## Extended by

- [`RichTextAttachmentMention`](RichTextAttachmentMention.md)
- [`RichTextBroadcastMention`](RichTextBroadcastMention.md)
- [`RichTextCanvas`](RichTextCanvas.md)
- [`RichTextCanvasMessageUnfurl`](RichTextCanvasMessageUnfurl.md)
- [`RichTextCanvasUserMention`](RichTextCanvasUserMention.md)
- [`RichTextColor`](RichTextColor.md)
- [`RichTextChannelMention`](RichTextChannelMention.md)
- [`RichTextDate`](RichTextDate.md)
- [`RichTextEmoji`](RichTextEmoji.md)
- [`RichTextLink`](RichTextLink.md)
- [`RichTextMessageMention`](RichTextMessageMention.md)
- [`RichTextTeamMention`](RichTextTeamMention.md)
- [`RichTextText`](RichTextText.md)
- [`RichTextUserMention`](RichTextUserMention.md)
- [`RichTextUsergroupMention`](RichTextUsergroupMention.md)
- [`RichTextWorkObjectMention`](RichTextWorkObjectMention.md)
- [`RichTextWorkflowMention`](RichTextWorkflowMention.md)

## Properties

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
