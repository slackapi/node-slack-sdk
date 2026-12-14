---
"@slack/types": minor
---

feat(types): add the [`citation`](https://docs.slack.dev/reference/block-kit/block-elements/citation-element) rich text element

`RichTextElement` now includes `RichTextCitation`, which has no `style` field, so code that reads `style` from a `RichTextElement` narrows on `type` (or checks `'style' in element`) first.
