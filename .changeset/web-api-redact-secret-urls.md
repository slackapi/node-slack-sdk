---
"@slack/web-api": patch
---

fix(web-api): redact incoming webhook URLs and WebSocket URLs, such as the `apps.connections.open` URL with its connection ticket, from debug logs
