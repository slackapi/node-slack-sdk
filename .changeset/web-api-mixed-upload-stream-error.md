---
"@slack/web-api": patch
---

fix(web-api): reject `files.uploadV2` instead of crashing when a `file_uploads` stream errors alongside a top-level `file` or an invalid `file_uploads` entry
