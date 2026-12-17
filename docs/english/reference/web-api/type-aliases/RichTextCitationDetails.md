[@slack/web-api](../index.md) / RichTextCitationDetails

# Type Alias: RichTextCitationDetails

```ts
type RichTextCitationDetails = 
  | RichTextCitationExternalDetails
  | RichTextCitationFileDetails
  | RichTextCitationMemoryDetails
  | RichTextCitationMessageDetails
  | RichTextCitationWebDetails;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:894

## Description

Details about the cited source of a [RichTextCitation](../interfaces/RichTextCitation.md): a `file`, `external`, `web`, `message`,
or `memory` object.
