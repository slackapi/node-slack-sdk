---
"@slack/types": minor
---

feat(types): allow `mrkdwn` descriptions on checkbox and radio button [options](https://docs.slack.dev/reference/block-kit/composition-objects/option-object). `MrkdwnOption.text` and `Option.description` now accept `PlainTextElement` or `MrkdwnElement`, so code that reads them as one text type may need to check `type` first.
