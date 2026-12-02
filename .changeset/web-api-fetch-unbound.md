---
"@slack/web-api": patch
---

fix: call the configured `fetch` without `this` bound to the `WebClient`, so the default global `fetch` works on runtimes such as Cloudflare Workers that throw "Illegal invocation" otherwise
