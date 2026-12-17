---
"@slack/web-api": minor
---

feat: `admin.apps.uninstall` arguments now take `team_ids`, the comma-separated IDs of the teams to uninstall from, which Slack reads with `enterprise_id`. Before, the arguments typed `team_id`, which Slack ignores. `team_id` still compiles and is sent as before, and is now deprecated.
