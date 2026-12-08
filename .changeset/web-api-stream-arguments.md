---
"@slack/web-api": patch
---

fix(web-api): upload readable stream arguments such as `users.setPhoto` `image` as multipart file parts, as in v7, instead of sending them as JSON strings
