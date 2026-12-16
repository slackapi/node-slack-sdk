---
"@slack/web-api": minor
---

Adds `settings.managed_app_settings`, with its `external_app_management_url` and `is_install_from_slack_disabled` fields, to the `AppsManifestExportResponse` type of the [`apps.manifest.export`](https://docs.slack.dev/reference/methods/apps.manifest.export) method, and widens the `default` of `events` entries to include `boolean` and the `value` of their `choices` to include `number`, regenerated from the latest java-slack-sdk samples. Code that treats a `default` or choice `value` that isn't a `string` as the object now also checks for a `boolean` or `number`.
