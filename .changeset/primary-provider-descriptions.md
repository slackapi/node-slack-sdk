---
"@slack/web-api": patch
---

docs(web-api): derive `UserConnectionPrimaryProvider` from the `AuthProviderBlock` type of `@slack/types`, so the `primary_provider` field descriptions of [`apps.user.connection.requestAuth`](https://docs.slack.dev/reference/methods/apps.user.connection.requestAuth) match the [`auth_provider`](https://docs.slack.dev/reference/block-kit/blocks/auth-provider-block) block reference, where the **Connect** and **Disconnect** buttons use the fixed `auth_provider_connect` and `auth_provider_disconnect` action IDs and send the provider as their `value`
