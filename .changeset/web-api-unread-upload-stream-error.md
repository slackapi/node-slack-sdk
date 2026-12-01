---
"@slack/web-api": patch
---

fix(web-api): reject `files.uploadV2` with the validation error instead of crashing when the invalid upload's own file stream errors
