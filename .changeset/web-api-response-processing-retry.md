---
"@slack/web-api": patch
---

Do not retry or wrap errors raised while processing a fully received response body; continue retrying transport failures and interrupted body reads.
