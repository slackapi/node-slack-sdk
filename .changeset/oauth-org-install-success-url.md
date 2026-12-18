---
"@slack/oauth": patch
---

fix(oauth): send an organization-wide install from the default success page to the app's `manage/integrations/profile/<APP_ID>/workspaces/add` page, the path the [developing for Enterprise organizations](https://docs.slack.dev/enterprise/developing-for-enterprise-orgs) guide uses, in place of the older `manage/organization/apps/profile` path, which reaches the same page through an extra redirect
