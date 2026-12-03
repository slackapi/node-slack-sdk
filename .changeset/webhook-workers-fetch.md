---
"@slack/webhook": patch
---

fix(webhook): send `IncomingWebhook` and `WebhookTrigger` requests on Cloudflare Workers by calling `fetch` without the client as its receiver and not using `redirect: "error"`; a redirect response now rejects with an HTTP error
