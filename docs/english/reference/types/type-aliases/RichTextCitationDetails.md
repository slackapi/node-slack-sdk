[@slack/types](../index.md) / RichTextCitationDetails

# Type Alias: RichTextCitationDetails

```ts
type RichTextCitationDetails = 
  | RichTextCitationExternalDetails
  | RichTextCitationFileDetails
  | RichTextCitationMemoryDetails
  | RichTextCitationMessageDetails
  | RichTextCitationWebDetails;
```

Defined in: [block-kit/block-elements.ts:992](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L992)

## Description

Details about the cited source of a [RichTextCitation](../interfaces/RichTextCitation.md): a `file`, `external`, `web`, `message`,
or `memory` object.
