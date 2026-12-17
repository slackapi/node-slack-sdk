---
"@slack/web-api": minor
---

feat(web-api): mark `mcp_servers.<server_key>.headers` in app manifests as deprecated, since the [app manifest reference](https://docs.slack.dev/reference/app-manifest) no longer lists it. `headers` still compiles and is sent as before.
