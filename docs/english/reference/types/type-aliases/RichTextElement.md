[@slack/types](../index.md) / RichTextElement

# Type Alias: RichTextElement

```ts
type RichTextElement = 
  | RichTextAttachmentMention
  | RichTextBroadcastMention
  | RichTextCanvas
  | RichTextCanvasMessageUnfurl
  | RichTextCanvasUserMention
  | RichTextCitation
  | RichTextColor
  | RichTextChannelMention
  | RichTextDate
  | RichTextEmoji
  | RichTextFile
  | RichTextLink
  | RichTextListRecord
  | RichTextMessageMention
  | RichTextSalesforceDataField
  | RichTextTag
  | RichTextTeamMention
  | RichTextText
  | RichTextUserMention
  | RichTextUsergroupMention
  | RichTextWorkObjectMention
  | RichTextWorkflowMention;
```

Defined in: [block-kit/block-elements.ts:1490](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1490)

## Description

Union of rich text sub-elements for use within rich text blocks.
