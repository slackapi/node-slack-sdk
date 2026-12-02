---
"@slack/web-api": patch
---

fix(web-api): call the configured `fetch` without the `WebClient` as its `this`, so a strict global `fetch` no longer throws "Illegal invocation"
