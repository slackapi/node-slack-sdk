---
"@slack/web-api": patch
---

Fixes `getFileDataAsStream` to decode string chunks using the stream's encoding instead of throwing `TypeError` in `Buffer.concat`, and rejects with `WebAPIFileUploadReadFileDataError` on unexpected chunk types.
