---
"@slack/web-api": patch
---

fix(web-api): send requests on Cloudflare Workers by not using `redirect: "error"`; a redirect response now rejects with `WebAPIHTTPError`, as in v7
