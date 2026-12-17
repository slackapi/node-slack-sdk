---
"@slack/web-api": minor
---

feat: `admin.apps.uninstall` arguments now take `team_ids`, the comma-separated IDs of the teams to uninstall from, as the alternative to `enterprise_id`. Before, the arguments typed `team_id`, which is no longer listed in the method reference. `team_id` still compiles and is sent as before, and is now deprecated.
