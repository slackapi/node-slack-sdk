---
"@slack/web-api": minor
---

feat: `admin.users.session.invalidate` arguments now take `user_id`, the ID of the user that the session belongs to, which Slack requires. `team_id` is now optional and deprecated, since it's no longer listed in the method reference.
