---
"@slack/web-api": minor
---

feat(web-api): add `icon_emoji`, `icon_url` and `username` to [`filesUploadV2`](https://docs.slack.dev/tools/node-slack-sdk/web-api/#upload-a-file) arguments to customize the file share message

A `file_uploads` entry that sets one of them now throws `WebAPIFileUploadInvalidArgumentsError`, the same as `initial_comment`.
