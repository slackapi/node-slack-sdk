[@slack/types](../index.md) / RichTextElement

# Type Alias: RichTextElement

```ts
type RichTextElement = 
  | RichTextAttachmentMention
  | RichTextBroadcastMention
  | RichTextCanvas
  | RichTextCanvasMessageUnfurl
  | RichTextCanvasUserMention
  | RichTextColor
  | RichTextChannelMention
  | RichTextDate
  | RichTextEmoji
  | RichTextLink
  | RichTextMessageMention
  | RichTextTeamMention
  | RichTextText
  | RichTextUserMention
  | RichTextUsergroupMention
  | RichTextWorkObjectMention
  | RichTextWorkflowMention;
```

Defined in: [block-kit/block-elements.ts:1238](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1238)

## Description

Union of rich text sub-elements for use within rich text blocks.
