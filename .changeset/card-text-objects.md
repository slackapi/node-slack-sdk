---
"@slack/types": minor
---

feat(types): accept `plain_text` in the `title`, `subtitle` and `body` fields of the [`card`](https://docs.slack.dev/reference/block-kit/blocks/card-block) block

These fields are now typed as `TextObject` instead of `MrkdwnElement`. Code that reads `verbatim` from them may need to check `type` is `mrkdwn` first.
