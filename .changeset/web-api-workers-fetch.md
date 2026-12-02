---
"@slack/web-api": patch
---

fix(web-api): send requests on Cloudflare Workers by calling `fetch` without the client as its receiver and not using `redirect: "error"`; a redirect response now rejects with `WebAPIHTTPError`, as in v7
