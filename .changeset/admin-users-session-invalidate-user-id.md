---
"@slack/web-api": minor
---

feat: `admin.users.session.invalidate` arguments now take `user_id`, the ID of the user that the session belongs to, which Slack requires. `team_id` is deprecated, since Slack does not use it, and is still required and sent as before.
