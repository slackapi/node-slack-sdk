# @slack/web-api

## 8.11.0

### Minor Changes

- 79fe519: feat: add the [`managed_app_deleted`](https://docs.slack.dev/reference/events/managed_app_deleted) event to the app manifest event types
- 0b1574e: Adds `enterprise` to the `OauthV2UserAccessResponse` type of the [`oauth.v2.user.access`](https://docs.slack.dev/reference/methods/oauth.v2.user.access) method, which now shares its `Enterprise` interface with `team` in place of `Team`, regenerated from the latest java-slack-sdk samples.
- 93dcf9f: Adds `is_transcription_region_supported`, which says whether transcription is supported for a [file](https://docs.slack.dev/reference/objects/file-object), to the files and `display_error` to the file `transcription` in the `ChatPostMessageResponse`, `ChatScheduleMessageResponse`, `ChatStopStreamResponse`, `ChatUpdateResponse`, `ConversationsHistoryResponse`, `ConversationsListResponse`, `ConversationsOpenResponse`, `ConversationsRepliesResponse`, `FilesInfoResponse`, `FilesListResponse`, `FilesRemoteAddResponse`, `FilesRemoteInfoResponse`, `FilesRemoteListResponse`, `FilesRemoteShareResponse`, `FilesRemoteUpdateResponse`, `PinsListResponse`, `ReactionsGetResponse`, `ReactionsListResponse`, `SearchAllResponse`, `SearchFilesResponse` and `SearchMessagesResponse` types, regenerated from the latest java-slack-sdk samples.

### Patch Changes

- Updated dependencies [9825082]
- Updated dependencies [da2bb80]
- Updated dependencies [a16d949]
- Updated dependencies [9e9a996]
  - @slack/types@3.7.0

## 8.10.0

### Minor Changes

- eb5e539: feat(web-api): add [`admin.analytics.members.activity`](https://docs.slack.dev/reference/methods/admin.analytics.members.activity) method
- 714d5f9: feat(web-api): add [`admin.analytics.members.metadata`](https://docs.slack.dev/reference/methods/admin.analytics.members.metadata) method
- d940cea: feat(web-api): add [`admin.analytics.messages.activity`](https://docs.slack.dev/reference/methods/admin.analytics.messages.activity) method
- 4ed54e4: feat(web-api): add [`admin.analytics.messages.metadata`](https://docs.slack.dev/reference/methods/admin.analytics.messages.metadata) method
- d2775cf: feat(web-api): add [`admin.apps.permissions.add`](https://docs.slack.dev/reference/methods/admin.apps.permissions.add) method
- ee7dfa7: feat(web-api): add [`admin.apps.permissions.list`](https://docs.slack.dev/reference/methods/admin.apps.permissions.list) method
- d114c4c: feat(web-api): add [`admin.apps.permissions.remove`](https://docs.slack.dev/reference/methods/admin.apps.permissions.remove) method
- dd094fe: feat(web-api): add [`admin.apps.permissions.set`](https://docs.slack.dev/reference/methods/admin.apps.permissions.set) method
- 1909b5b: feat: `admin.apps.uninstall` arguments now take `team_ids`, the comma-separated IDs of the teams to uninstall from, as the alternative to `enterprise_id`. Before, the arguments typed `team_id`, which is no longer listed in the method reference. `team_id` still compiles and is sent as before, and is now deprecated.
- e382cae: feat(web-api): add [`admin.audit.anomaly.allow.getItem`](https://docs.slack.dev/reference/methods/admin.audit.anomaly.allow.getItem) method
- d1ee4d6: feat(web-api): add [`admin.audit.anomaly.allow.updateItem`](https://docs.slack.dev/reference/methods/admin.audit.anomaly.allow.updateItem) method
- 1f6a6e0: feat(web-api): add [`admin.conversations.bulkSetExcludeFromSlackAi`](https://docs.slack.dev/reference/methods/admin.conversations.bulkSetExcludeFromSlackAi) method
- 26ddc79: feat(web-api): add [`admin.conversations.bulkSetProperties`](https://docs.slack.dev/reference/methods/admin.conversations.bulkSetProperties) method
- 28b874e: feat(web-api): add [`admin.conversations.kick`](https://docs.slack.dev/reference/methods/admin.conversations.kick) method
- d30dcdd: feat(web-api): add [`admin.usergroups.addUsers`](https://docs.slack.dev/reference/methods/admin.usergroups.addUsers) method
- e93dce9: feat(web-api): add [`admin.usergroups.create`](https://docs.slack.dev/reference/methods/admin.usergroups.create) method
- b675059: feat(web-api): add [`admin.usergroups.fetch`](https://docs.slack.dev/reference/methods/admin.usergroups.fetch) method
- 68b5d24: feat(web-api): add [`admin.usergroups.removeTeams`](https://docs.slack.dev/reference/methods/admin.usergroups.removeTeams) method
- dcca17d: feat(web-api): add [`admin.usergroups.removeUsers`](https://docs.slack.dev/reference/methods/admin.usergroups.removeUsers) method
- 4015f17: feat(web-api): add [`admin.usergroups.update`](https://docs.slack.dev/reference/methods/admin.usergroups.update) method
- 1e1206b: feat(web-api): add [`admin.usergroups.uploadUsers`](https://docs.slack.dev/reference/methods/admin.usergroups.uploadUsers) method
- 58b8a1a: feat(web-api): add [`admin.users.access.pause`](https://docs.slack.dev/reference/methods/admin.users.access.pause) method
- 83c5a73: feat(web-api): add [`admin.users.access.resume`](https://docs.slack.dev/reference/methods/admin.users.access.resume) method
- 066bd38: feat(web-api): add [`admin.users.deactivate`](https://docs.slack.dev/reference/methods/admin.users.deactivate) method
- 3fe4c46: feat: `admin.users.session.invalidate` arguments now take `user_id`, the ID of the user that the session belongs to, which Slack requires. `team_id` is now optional and deprecated, since it's no longer listed in the method reference.
- 9722a73: feat(web-api): add `current_draft_last_updated_ts` and `unfurl_app_links` to [`chat.postMessage`](https://docs.slack.dev/reference/methods/chat.postMessage), `metadata` to [`chat.postEphemeral`](https://docs.slack.dev/reference/methods/chat.postEphemeral) and `unfurled_attachments` to [`chat.update`](https://docs.slack.dev/reference/methods/chat.update) arguments
- 46f1f7b: feat(web-api): add `allow_child_auto_install`, `bot_scopes` and `user_scopes` to [`admin.apps.approve`](https://docs.slack.dev/reference/methods/admin.apps.approve), `rich_link_preview_types` to [`admin.apps.config.lookup`](https://docs.slack.dev/reference/methods/admin.apps.config.lookup) and `rich_link_preview_type` to [`admin.apps.config.set`](https://docs.slack.dev/reference/methods/admin.apps.config.set) arguments
- 208abf9: feat(web-api): add `access_level` to [`bookmarks.add`](https://docs.slack.dev/reference/methods/bookmarks.add) and `quip_section_id` to [`bookmarks.remove`](https://docs.slack.dev/reference/methods/bookmarks.remove) arguments
- 7cbbb0b: feat(web-api): add `channels`, `icon_emoji`, `icon_url` and `username` to [`files.completeUploadExternal`](https://docs.slack.dev/reference/methods/files.completeUploadExternal) arguments
- c112a3a: feat(web-api): add `icon_emoji`, `icon_url` and `username` to [`filesUploadV2`](https://docs.slack.dev/tools/node-slack-sdk/web-api/#upload-a-file) arguments

  A `file_uploads` entry that sets one of them now throws `WebAPIFileUploadInvalidArgumentsError`, the same as `initial_comment`.
- 581a32d: feat(web-api): add `custom_category_id` to [`admin.slackbot.skills.list`](https://docs.slack.dev/reference/methods/admin.slackbot.skills.list), [`slackbot.skills.create`](https://docs.slack.dev/reference/methods/slackbot.skills.create), [`slackbot.skills.list`](https://docs.slack.dev/reference/methods/slackbot.skills.list) and [`slackbot.skills.update`](https://docs.slack.dev/reference/methods/slackbot.skills.update) arguments, and `app_id` to [`slackbot.skills.library.add`](https://docs.slack.dev/reference/methods/slackbot.skills.library.add), [`slackbot.skills.library.remove`](https://docs.slack.dev/reference/methods/slackbot.skills.library.remove) and [`slackbot.skills.list`](https://docs.slack.dev/reference/methods/slackbot.skills.list) arguments
- 1ba8d81: feat(web-api): add `format`, `include_attachments` and `include_threads` to [`slackLists.download.start`](https://docs.slack.dev/reference/methods/slackLists.download.start), `format`, `include_archived`, `include_attachments` and `include_threads` to [`slackLists.download.get`](https://docs.slack.dev/reference/methods/slackLists.download.get), and `include_list` and `view_id` to [`slackLists.items.list`](https://docs.slack.dev/reference/methods/slackLists.items.list) arguments
- 633b06d: feat(web-api): add `additional_channels` and `enable_section` to [`usergroups.create`](https://docs.slack.dev/reference/methods/usergroups.create) and [`usergroups.update`](https://docs.slack.dev/reference/methods/usergroups.update) arguments, and `additional_channels` and `is_shared` to [`usergroups.users.update`](https://docs.slack.dev/reference/methods/usergroups.users.update) arguments
- f6c4cbe: feat(web-api): add `exclude_muted` to [`users.conversations`](https://docs.slack.dev/reference/methods/users.conversations) arguments
- b251fda: Adds the `AdminAnalyticsMembersActivityResponse` and `AdminAnalyticsMembersMetadataResponse` types of the [`admin.analytics.members.activity`](https://docs.slack.dev/reference/methods/admin.analytics.members.activity) and [`admin.analytics.members.metadata`](https://docs.slack.dev/reference/methods/admin.analytics.members.metadata) methods, and `enterprise_id` to the `usergroup` of the `UsergroupsDisableResponse` type of the [`usergroups.disable`](https://docs.slack.dev/reference/methods/usergroups.disable) method, regenerated from the latest java-slack-sdk samples.
- f2c671e: Adds `show_search_input`, which says whether a [`static_select`](https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element#static_select) menu shows a search input, to the block accessories in the `ChatPostMessageResponse`, `ChatScheduleMessageResponse`, `ChatStopStreamResponse`, `ChatUpdateResponse`, `ConversationsHistoryResponse`, `ConversationsListResponse`, `ConversationsOpenResponse`, `ConversationsRepliesResponse`, `FilesInfoResponse`, `FilesListResponse`, `FilesRemoteAddResponse`, `FilesRemoteInfoResponse`, `FilesRemoteListResponse`, `FilesRemoteShareResponse`, `FilesRemoteUpdateResponse`, `PinsListResponse`, `ReactionsGetResponse`, `ReactionsListResponse`, `SearchAllResponse`, `SearchFilesResponse` and `SearchMessagesResponse` types, and to the input and actions block elements of the `view` in the `ViewsOpenResponse`, `ViewsPublishResponse`, `ViewsPushResponse` and `ViewsUpdateResponse` types of the [`views.open`](https://docs.slack.dev/reference/methods/views.open), [`views.publish`](https://docs.slack.dev/reference/methods/views.publish), [`views.push`](https://docs.slack.dev/reference/methods/views.push) and [`views.update`](https://docs.slack.dev/reference/methods/views.update) methods. Also adds `warning` to the `AdminConversationsInviteResponse` type of the [`admin.conversations.invite`](https://docs.slack.dev/reference/methods/admin.conversations.invite) method and types its `failed_user_ids` as a map keyed by user ID, regenerated from the latest java-slack-sdk samples.

### Patch Changes

- f3e7313: docs(web-api): match the `channel_ids` description of the [`admin.analytics.channels.activity`](https://docs.slack.dev/reference/methods/admin.analytics.channels.activity) method to the reference: IDs that are not channels of the organization or workspace are left out of the results, and `invalid_arguments` returns only when none of the IDs is one
- c678cb9: docs(web-api): match the argument descriptions of [`canvases.access.delete`](https://docs.slack.dev/reference/methods/canvases.access.delete), [`canvases.access.set`](https://docs.slack.dev/reference/methods/canvases.access.set), [`canvases.create`](https://docs.slack.dev/reference/methods/canvases.create), [`canvases.delete`](https://docs.slack.dev/reference/methods/canvases.delete), [`canvases.edit`](https://docs.slack.dev/reference/methods/canvases.edit), [`canvases.getContent`](https://docs.slack.dev/reference/methods/canvases.getContent), [`canvases.sections.lookup`](https://docs.slack.dev/reference/methods/canvases.sections.lookup) and [`conversations.canvases.create`](https://docs.slack.dev/reference/methods/conversations.canvases.create) to the reference
- b577fa8: docs(web-api): match the argument descriptions of [`chat.appendStream`](https://docs.slack.dev/reference/methods/chat.appendStream), [`chat.deleteScheduledMessage`](https://docs.slack.dev/reference/methods/chat.deleteScheduledMessage), [`chat.getPermalink`](https://docs.slack.dev/reference/methods/chat.getPermalink), [`chat.postMessage`](https://docs.slack.dev/reference/methods/chat.postMessage), [`chat.scheduleMessage`](https://docs.slack.dev/reference/methods/chat.scheduleMessage), [`chat.startStream`](https://docs.slack.dev/reference/methods/chat.startStream), [`chat.stopStream`](https://docs.slack.dev/reference/methods/chat.stopStream) and [`chat.unfurl`](https://docs.slack.dev/reference/methods/chat.unfurl) to the reference
- 4d47afa: docs(web-api): match the argument descriptions of [`conversations.externalInvitePermissions.set`](https://docs.slack.dev/reference/methods/conversations.externalInvitePermissions.set), [`conversations.history`](https://docs.slack.dev/reference/methods/conversations.history), [`conversations.inviteShared`](https://docs.slack.dev/reference/methods/conversations.inviteShared), [`conversations.kick`](https://docs.slack.dev/reference/methods/conversations.kick), [`conversations.list`](https://docs.slack.dev/reference/methods/conversations.list), [`conversations.replies`](https://docs.slack.dev/reference/methods/conversations.replies), [`conversations.requestSharedInvite.approve`](https://docs.slack.dev/reference/methods/conversations.requestSharedInvite.approve) and [`conversations.setPurpose`](https://docs.slack.dev/reference/methods/conversations.setPurpose) to the reference
- 3fd13c3: docs(web-api): match the argument descriptions of [`views.open`](https://docs.slack.dev/reference/methods/views.open), [`views.publish`](https://docs.slack.dev/reference/methods/views.publish) and [`views.push`](https://docs.slack.dev/reference/methods/views.push) to the reference
- ca84bed: docs(web-api): add the [`auth.test`](https://docs.slack.dev/reference/methods/auth.test) and [`calls.participants.remove`](https://docs.slack.dev/reference/methods/calls.participants.remove) method descriptions and reference links, and name [`entity.presentDetails`](https://docs.slack.dev/reference/methods/entity.presentDetails) in its reference link
- Updated dependencies [9690ab9]
- Updated dependencies [b6f53a0]
- Updated dependencies [c6a7613]
- Updated dependencies [c381664]
  - @slack/types@3.6.0

## 8.9.0

### Minor Changes

- 390d959: feat(web-api): add [`admin.analytics.channels.activity`](https://docs.slack.dev/reference/methods/admin.analytics.channels.activity) method
- 3292b84: feat(web-api): add [`admin.analytics.channels.metadata`](https://docs.slack.dev/reference/methods/admin.analytics.channels.metadata) method
- 98616eb: feat(web-api): add [`admin.analytics.slackbot.skills`](https://docs.slack.dev/reference/methods/admin.analytics.slackbot.skills) method
- 98e0d41: feat(web-api): add [`admin.analytics.slackbot.tools`](https://docs.slack.dev/reference/methods/admin.analytics.slackbot.tools) method
- dda9e45: feat(web-api): add [`apps.collaborators.add`](https://docs.slack.dev/reference/methods/apps.collaborators.add) method
- 0348e94: feat(web-api): add [`apps.collaborators.list`](https://docs.slack.dev/reference/methods/apps.collaborators.list) method
- 711a3b5: feat(web-api): add [`apps.collaborators.remove`](https://docs.slack.dev/reference/methods/apps.collaborators.remove) method
- 9d0f014: feat(web-api): add [`apps.connectManager`](https://docs.slack.dev/reference/methods/apps.connectManager) method
- f8c4681: feat(web-api): add [`apps.disconnectManager`](https://docs.slack.dev/reference/methods/apps.disconnectManager) method
- 951231a: feat(web-api): add [`apps.managedInstall`](https://docs.slack.dev/reference/methods/apps.managedInstall) method
- 8d1c9f6: feat(web-api): add [`apps.managed.teamAccess.revoke`](https://docs.slack.dev/reference/methods/apps.managed.teamAccess.revoke) method
- 39b0a6d: feat(web-api): add [`functions.distributions.permissions.add`](https://docs.slack.dev/reference/methods/functions.distributions.permissions.add) method
- 015ed2e: feat(web-api): add [`functions.distributions.permissions.list`](https://docs.slack.dev/reference/methods/functions.distributions.permissions.list) method
- 108d6c4: feat(web-api): add [`functions.distributions.permissions.remove`](https://docs.slack.dev/reference/methods/functions.distributions.permissions.remove) method
- 104fa4e: feat(web-api): add [`functions.distributions.permissions.set`](https://docs.slack.dev/reference/methods/functions.distributions.permissions.set) method
- 7f991f4: feat(web-api): add [`functions.workflows.steps.list`](https://docs.slack.dev/reference/methods/functions.workflows.steps.list) method
- 4ec7d8b: feat(web-api): add [`functions.workflows.steps.responses.export`](https://docs.slack.dev/reference/methods/functions.workflows.steps.responses.export) method
- c472ce8: feat: add `settings.managed_app_settings` to the app manifest types
- c960171: Adds the `language` of `rich_text_preformatted` elements to the response types that carry message blocks, regenerated from the latest java-slack-sdk samples.
- 1642940: Adds `settings.managed_app_settings`, with its `external_app_management_url` and `is_install_from_slack_disabled` fields, to the `AppsManifestExportResponse` type of the [`apps.manifest.export`](https://docs.slack.dev/reference/methods/apps.manifest.export) method, and widens the `default` of `events` entries to include `boolean` and the `value` of their `choices` to include `number`, regenerated from the latest java-slack-sdk samples. Code that treats a `default` or choice `value` that isn't a `string` as the object now also checks for a `boolean` or `number`.
- f3a6db0: feat(web-api): add [`workflows.triggers.permissions.add`](https://docs.slack.dev/reference/methods/workflows.triggers.permissions.add) method
- 176dffd: feat(web-api): add [`workflows.triggers.permissions.list`](https://docs.slack.dev/reference/methods/workflows.triggers.permissions.list) method
- 783b504: feat(web-api): add [`workflows.triggers.permissions.remove`](https://docs.slack.dev/reference/methods/workflows.triggers.permissions.remove) method
- e832230: feat(web-api): add [`workflows.triggers.permissions.set`](https://docs.slack.dev/reference/methods/workflows.triggers.permissions.set) method

### Patch Changes

- b62b7e0: docs(web-api): point the [`admin.analytics.getFile`](https://docs.slack.dev/reference/methods/admin.analytics.getFile) method reference link at its own page, and name the `admin.usergroups.*` methods in their reference links, and close the code spans on the `search.*` reference links
- b515e7f: fix(web-api): let ES modules import `retryPolicies` by name on Node.js 20 and 22, where `import { retryPolicies } from '@slack/web-api'` threw `SyntaxError: Named export 'retryPolicies' not found`.
- e04443c: fix(web-api): redact `client_secret`, `assertion`, `code_verifier`, `code`, and `signing_secret` from debug logs
- 694ef60: fix(web-api): redact incoming webhook URLs and WebSocket URLs, such as the `apps.connections.open` URL with its connection ticket, from debug logs
- Updated dependencies [445b3f5]
- Updated dependencies [e04ed73]
- Updated dependencies [585a4b1]
- Updated dependencies [cae133b]
- Updated dependencies [e020555]
- Updated dependencies [dfe2172]
  - @slack/types@3.5.0

## 8.8.0

### Minor Changes

- a3c6462: feat(web-api): add [`admin.conversations.createForObjects`](https://docs.slack.dev/reference/methods/admin.conversations.createForObjects), [`admin.conversations.linkObjects`](https://docs.slack.dev/reference/methods/admin.conversations.linkObjects) and [`admin.conversations.unlinkObjects`](https://docs.slack.dev/reference/methods/admin.conversations.unlinkObjects) methods
- 42d8f37: feat(web-api): add [`apps.auth.external.delete`](https://docs.slack.dev/reference/methods/apps.auth.external.delete) method
- cc6d2dc: feat(web-api): add [`apps.auth.external.get`](https://docs.slack.dev/reference/methods/apps.auth.external.get) method
- 2da19e6: Adds `events` and `workflows` to the [`apps.manifest.export`](https://docs.slack.dev/reference/methods/apps.manifest.export) response type, regenerated from the latest java-slack-sdk samples.
- 5344ff6: feat(web-api): add [`oauth.v2.beginShortTokenRotation`](https://docs.slack.dev/reference/methods/oauth.v2.beginShortTokenRotation) method
- 85ed7cc: feat(web-api): add [`oauth.v2.completeShortTokenRotation`](https://docs.slack.dev/reference/methods/oauth.v2.completeShortTokenRotation) method
- 0b0c378: feat(web-api): add [`slackbot.feedback.list`](https://docs.slack.dev/reference/methods/slackbot.feedback.list) method
- 95e65c6: feat(web-api): add [`slackbot.traces.list`](https://docs.slack.dev/reference/methods/slackbot.traces.list) method

### Patch Changes

- 3b050db: fix(web-api): use the `token` passed to `chatStream` for the requests that start, append to, and stop the stream
- cc2449f: docs(web-api): derive `UserConnectionPrimaryProvider` from the `AuthProviderBlock` type of `@slack/types`, so the `primary_provider` field descriptions of [`apps.user.connection.requestAuth`](https://docs.slack.dev/reference/methods/apps.user.connection.requestAuth) match the [`auth_provider`](https://docs.slack.dev/reference/block-kit/blocks/auth-provider-block) block reference, where the **Connect** and **Disconnect** buttons use the fixed `auth_provider_connect` and `auth_provider_disconnect` action IDs and send the provider as their `value`
- Updated dependencies [8a08b6c]
- Updated dependencies [537e25b]
- Updated dependencies [1256030]
- Updated dependencies [65a2378]
- Updated dependencies [7f950fd]
- Updated dependencies [4e2ef3d]
- Updated dependencies [19faf56]
- Updated dependencies [b19a9de]
- Updated dependencies [51e2909]
- Updated dependencies [812f5d5]
- Updated dependencies [6afed79]
- Updated dependencies [f1319e1]
- Updated dependencies [8bb1a82]
- Updated dependencies [813e5d2]
- Updated dependencies [368c39f]
  - @slack/types@3.4.0

## 8.7.0

### Minor Changes

- acb7343: feat(web-api): add `code_channel.pr_status` to [`agents.conversations.setProperties`](https://docs.slack.dev/reference/methods/agents.conversations.setProperties) arguments
- 6b8c465: feat(web-api): add `file_id` and `list_id` to [`agents.conversations.setView`](https://docs.slack.dev/reference/methods/agents.conversations.setView) arguments
- 9b4f046: feat(web-api): add `BookmarksAddFolderArguments` for `type: 'local_folder'` in [`bookmarks.add`](https://docs.slack.dev/reference/methods/bookmarks.add) and `include_folders` to [`bookmarks.list`](https://docs.slack.dev/reference/methods/bookmarks.list) arguments
- 12cff67: feat(web-api): mark [`assistant.threads.setStatus`](https://docs.slack.dev/reference/methods/assistant.threads.setStatus) and [`assistant.threads.setTitle`](https://docs.slack.dev/reference/methods/assistant.threads.setTitle) as deprecated in favor of [`agents.sessions.setStatus`](https://docs.slack.dev/reference/methods/agents.sessions.setStatus) and [`agents.sessions.rename`](https://docs.slack.dev/reference/methods/agents.sessions.rename), and point the deprecated `stars.*` methods to the [`todos.*`](https://docs.slack.dev/changelog/2026/12/07/todos-api) methods
- 7611ffa: feat: add `agent_tasks_enabled` to `app_home`, `actions` to `assistant_view` and `suppress_mention_ephemeral` to `code_channels` in the app manifest types
- feb3eed: feat: add `app_directory` and `compliance` to the app manifest types
- b1f4041: feat: suggest the documented values for `compliance` fields in the app manifest types
- 8f7bf08: feat: add `datastores` and `outgoing_domains` to the app manifest types
- 811120f: feat: add the Events API events the events reference lists, such as `function_executed` and `agent_session_stopped`, to the app manifest event types
- 4c162e2: feat: add `external_auth_providers` to the app manifest types
- fd4b4a7: feat: add `scope_groups` and `use_app_aware_redirect_callback` to the external auth provider options in the app manifest types
- e3b9e9e: feat: add the `name` and `is_required` function parameter fields to the app manifest types
- 9aff56c: feat: add `mcp_servers` and `settings.is_mcp_enabled` to the app manifest types
- 292e0ea: feat: add `oauth_config.is_enterprise_managed_auth_supported`, `oauth_config.pkce_enabled`, `settings.app_level_token_rotation_enabled` and the documented bot and user scopes to the app manifest types
- 20fc181: feat: add the `rich_previews` and `search` features to the app manifest types
- 8fd532c: feat: add `settings.is_hosted` and `settings.siws_links` to the app manifest types
- 16d168c: feat(web-api): add `code_verifier` to [`oauth.v2.access`](https://docs.slack.dev/reference/methods/oauth.v2.access) arguments for PKCE
- 5f4ed40: feat(web-api): add [`todos.create`](https://docs.slack.dev/reference/methods/todos.create) method
- b85a7ec: feat(web-api): add [`todos.list`](https://docs.slack.dev/reference/methods/todos.list) method
- 45ec25d: feat(web-api): add [`todos.update`](https://docs.slack.dev/reference/methods/todos.update) method
- eec5888: feat(web-api): add webapi response changes as of 2026-12-09 with `is_discoverable` in [`admin.conversations.search`](https://docs.slack.dev/reference/methods/admin.conversations.search), `list_id` in [`agents.conversations.setView`](https://docs.slack.dev/reference/methods/agents.conversations.setView), `code_channel.pr_status` in [`conversations.info`](https://docs.slack.dev/reference/methods/conversations.info), and `app_directory`, `compliance`, `datastores`, `external_auth_providers`, `mcp_servers`, `outgoing_domains`, `types` and more manifest fields in [`apps.manifest.export`](https://docs.slack.dev/reference/methods/apps.manifest.export) responses

### Patch Changes

- 0c10fb6: docs: match the reworded app manifest reference descriptions for `external_auth_providers`, `mcp_servers`, `allowed_ip_address_ranges`, `bot_events`, `user_events`, `incoming_webhooks` and `incoming_webhooks_enabled`
- 5e3e21c: fix(web-api): upload readable stream arguments such as `users.setPhoto` `image` as multipart file parts, as in v7, instead of sending them as JSON strings

## 8.6.0

### Minor Changes

- e4a5193: feat(web-api): add [`entity.acknowledgeCommentAction`](https://docs.slack.dev/reference/methods/entity.acknowledgeCommentAction) method
- 3b27e4e: feat(web-api): add [`entity.presentComments`](https://docs.slack.dev/reference/methods/entity.presentComments) method
- 2a7adb1: feat(web-api): add [`oauth.v2.user.access`](https://docs.slack.dev/reference/methods/oauth.v2.user.access) method
- 1a1091f: feat(web-api): add [`slackbot.skillSets.create`](https://docs.slack.dev/reference/methods/slackbot.skillSets.create), [`slackbot.skillSets.delete`](https://docs.slack.dev/reference/methods/slackbot.skillSets.delete), [`slackbot.skillSets.info`](https://docs.slack.dev/reference/methods/slackbot.skillSets.info), [`slackbot.skillSets.items.add`](https://docs.slack.dev/reference/methods/slackbot.skillSets.items.add), [`slackbot.skillSets.items.remove`](https://docs.slack.dev/reference/methods/slackbot.skillSets.items.remove), [`slackbot.skillSets.library.add`](https://docs.slack.dev/reference/methods/slackbot.skillSets.library.add), [`slackbot.skillSets.library.remove`](https://docs.slack.dev/reference/methods/slackbot.skillSets.library.remove), [`slackbot.skillSets.list`](https://docs.slack.dev/reference/methods/slackbot.skillSets.list), and [`slackbot.skillSets.update`](https://docs.slack.dev/reference/methods/slackbot.skillSets.update) methods
- 6ee2686: feat(web-api): add webapi response changes as of 2026-12-03

### Patch Changes

- bb23fad: fix(web-api): call the configured `fetch` without the `WebClient` as its `this`, so a strict global `fetch` no longer throws "Illegal invocation"
- 498cfe3: fix(web-api): reject `files.uploadV2` instead of crashing when a `file_uploads` stream errors alongside a top-level `file` or an invalid `file_uploads` entry
- 8d4e90c: fix(web-api): reject `files.uploadV2` with the validation error instead of crashing when the invalid upload's own file stream errors
- 7d054f2: fix: reject `files.uploadV2` with a `WebAPIFileUploadReadFileDataError` when the `file` stream errors, instead of an uncaught exception
- 3694668: fix(web-api): send requests on Cloudflare Workers by not using `redirect: "error"`; a redirect response now rejects with `WebAPIHTTPError`, as in v7

## 8.5.0

### Minor Changes

- ada1acd: feat(web-api): add [`apps.icon.set`](https://docs.slack.dev/reference/methods/apps.icon.set) method
- 4e4d764: feat(web-api): add [`apps.managed.permissions.set`](https://docs.slack.dev/reference/methods/apps.managed.permissions.set) method
- 881ca7b: feat(web-api): add [`assistant.search.context`](https://docs.slack.dev/reference/methods/assistant.search.context) and [`assistant.search.info`](https://docs.slack.dev/reference/methods/assistant.search.info) methods
- 6330ef4: feat(web-api): add webapi response changes as of 2026-11-20

### Patch Changes

- de3e7e5: fix(web-api): accept `enterprise` in [`assistant.search.context`](https://docs.slack.dev/reference/methods/assistant.search.context) `content_types` and list its arguments in the reference order
- 7946a88: fix(web-api): accept string values for ID fields in response types
- Updated dependencies [fd8f6dd]
- Updated dependencies [bce2a92]
  - @slack/types@3.3.1

## 8.4.0

### Minor Changes

- 899eda5: feat(web-api): add [`admin.apps.mcp.servers.list`](https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.list) method
- 1952a35: feat(web-api): add [`admin.apps.mcp.servers.permissions.list`](https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.permissions.list) method
- a37e280: feat(web-api): add [`admin.apps.mcp.servers.permissions.set`](https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.permissions.set) method
- 0f1d293: feat(web-api): add [`admin.slackbot.skills.list`](https://docs.slack.dev/reference/methods/admin.slackbot.skills.list) method
- 3d2a7af: feat(web-api): add [`admin.slackbot.skills.publish`](https://docs.slack.dev/reference/methods/admin.slackbot.skills.publish) method
- d70965c: feat(web-api): add [`admin.slackbot.skills.setAutoEnabled`](https://docs.slack.dev/reference/methods/admin.slackbot.skills.setAutoEnabled) method
- 8168eb6: feat(web-api): add [`admin.slackbot.skills.unpublish`](https://docs.slack.dev/reference/methods/admin.slackbot.skills.unpublish) method
- c067369: feat(web-api): add [`slackbot.skills.create`](https://docs.slack.dev/reference/methods/slackbot.skills.create) method
- 5b7f2a4: feat(web-api): add [`slackbot.skills.delete`](https://docs.slack.dev/reference/methods/slackbot.skills.delete) method
- f9da63c: feat(web-api): add [`slackbot.skills.info`](https://docs.slack.dev/reference/methods/slackbot.skills.info) method
- 986cf60: feat(web-api): add [`slackbot.skills.library.add`](https://docs.slack.dev/reference/methods/slackbot.skills.library.add) method
- 406f478: feat(web-api): add [`slackbot.skills.library.remove`](https://docs.slack.dev/reference/methods/slackbot.skills.library.remove) method
- d67ffef: feat(web-api): add [`slackbot.skills.list`](https://docs.slack.dev/reference/methods/slackbot.skills.list) method
- b576822: feat(web-api): add [`slackbot.skills.update`](https://docs.slack.dev/reference/methods/slackbot.skills.update) method

### Patch Changes

- e1b15b2: Retry API calls whose response body is interrupted mid-read, as v7 did ([#2738](https://github.com/slackapi/node-slack-sdk/issues/2738)). A dropped connection or a `timeout` that fires while the body downloads now rejects with a `WebAPIRequestError` (with `code` and `original`) after the configured retries, instead of a raw `TypeError: terminated` with no retry.

## 8.3.0

### Minor Changes

- 604135c: feat: add support for apps.user.connection.requestAuth and apps.user.connection.bulkUpdate
- bf3ca27: feat(web-api): add [`canvases.getContent`](https://docs.slack.dev/reference/methods/canvases.getContent) method
- 4483395: feat: add the `code_channels` app manifest feature and the `code_channels:manage` bot scope to manifest types
- 651c298: feat: add the `user_connections` feature (`is_enabled`, `auth_hosts`) and the `user_connection` and `user_connection_status_requested` events to the app manifest types
- 9c6893e: Add the optional `include_slackbot_availability` argument and `team.slackbot_availability` response field to `team.info`.

### Patch Changes

- 28bd9f9: fix: image alt text passed to `files.uploadV2` is now saved. Before, it was sent as `alt_text`, which Slack ignores. Add `alt_txt` to `files.uploadV2` and `files.getUploadURLExternal` arguments, and deprecate `alt_text` in both. A deprecated `alt_text` passed to `files.uploadV2` is still sent as `alt_txt` ([#2788](https://github.com/slackapi/node-slack-sdk/issues/2788))
- Updated dependencies [1fabb45]
- Updated dependencies [6f6fbd1]
- Updated dependencies [e02e7fe]
- Updated dependencies [7c310ea]
  - @slack/types@3.3.0

## 8.2.0

### Minor Changes

- c523063: feat: add the `agents.conversations.*` methods for [Slack Code](https://docs.slack.dev/changelog/2026/08/20/slack-code) ([`create`](https://docs.slack.dev/reference/methods/agents.conversations.create), [`archive`](https://docs.slack.dev/reference/methods/agents.conversations.archive), [`setProperties`](https://docs.slack.dev/reference/methods/agents.conversations.setProperties), [`setView`](https://docs.slack.dev/reference/methods/agents.conversations.setView), [`setCommands`](https://docs.slack.dev/reference/methods/agents.conversations.setCommands), [`listViews`](https://docs.slack.dev/reference/methods/agents.conversations.listViews), [`removeView`](https://docs.slack.dev/reference/methods/agents.conversations.removeView), [`getCanvas`](https://docs.slack.dev/reference/methods/agents.conversations.getCanvas), [`setCanvasContent`](https://docs.slack.dev/reference/methods/agents.conversations.setCanvasContent)).

### Patch Changes

- Updated dependencies [ca6f416]
- Updated dependencies [abf184e]
- Updated dependencies [d420d00]
- Updated dependencies [52eeb05]
  - @slack/types@3.2.0

## 8.1.1

### Patch Changes

- 0ee1d99: fix: revert internal packages requiring esm loading for backward compatible support ([#2711](https://github.com/slackapi/node-slack-sdk/issues/2711))

## 8.1.0

### Minor Changes

- 955e6b9: feat(web-api): add support for [`admin.users.getExpiration`](https://docs.slack.dev/reference/methods/admin.users.getExpiration)
- 4322e14: feat(web-api): add [`agents.sessions.rename`](https://docs.slack.dev/reference/methods/agents.sessions.rename) and [`agents.sessions.setStatus`](https://docs.slack.dev/reference/methods/agents.sessions.setStatus)
- 4ba30a1: feat(web-api): add `session_status` to [`chat.stopStream`](https://docs.slack.dev/reference/methods/chat.stopStream) arguments
- bff3398: feat(web-api): add webapi response changes as of 2026-08-21

  Regenerate response types with new stable response properties (e.g. `agent_session` on message-bearing responses, `ListView` grouping/sort/filter fields, `bots.info` connector/workflow flags).

  Two fields are removed from `UsersListResponse`, neither of which is a real success-response property:
  - `Member.is_connector_bot` — not returned by `users.list`; this flag is surfaced on `bots.info` (added here to `BotsInfoResponse`).
  - `arg` — an error-response echo field, not part of a successful `users.list` body.

- f5fd35a: feat(web-api): add [`blocks.validate`](https://docs.slack.dev/reference/methods/blocks.validate) method

### Patch Changes

- Updated dependencies [916d8e9]
- Updated dependencies [f5e9a01]
  - @slack/types@3.1.0

## 8.0.0

### Major Changes

- fc98c8c: Drop Node.js 18 support. The minimum supported Node.js version is now 20.
- fc98c8c: Redesigned error handling to use proper `Error` subclasses instead of plain objects with a `code` property.

  **Migration:** Replace `if (error.code === ErrorCode.PlatformError)` with `if (error instanceof WebAPIPlatformError)`. All error classes extend a common `SlackError` base class (which extends `Error`), so you can also catch all SDK errors with `if (error instanceof SlackError)`.

  **New error class hierarchy:**
  - `SlackError` (abstract base)
    - `WebAPIPlatformError` — Slack API returned `ok: false`
    - `WebAPIRequestError` — Network/transport failure (original error in `cause`)
    - `WebAPIHTTPError` — Non-200 HTTP status from Slack
    - `WebAPIRateLimitedError` — HTTP 429 with `retryAfter` seconds
    - `WebAPIFileUploadInvalidArgumentsError` — Invalid file upload arguments
    - `WebAPIFileUploadReadFileDataError` — Failed to read file data for upload

  **Removed factory functions** (these were internal but exported — use `new` with the corresponding class instead):
  - `errorWithCode()`
  - `platformErrorFromResult()` → `new WebAPIPlatformError(...)`
  - `requestErrorWithOriginal()` → `new WebAPIRequestError(...)`
  - `httpErrorFromResponse()` → `new WebAPIHTTPError(...)`
  - `rateLimitedErrorWithDelay()` → `new WebAPIRateLimitedError(...)`

  **Other breaking type changes:**
  - `WebAPIHTTPError.headers` type changed from `IncomingHttpHeaders` to `Record<string, string>`.
  - The `CodedError` interface is deprecated — use `instanceof` checks with specific error classes instead.
  - Error `.name` values changed from generic `'Error'` to descriptive class names (e.g., `'WebAPIPlatformError'`).

- fc98c8c: Replaced `axios` with the standard Fetch API for all HTTP transport. The following options and types have been removed from `WebClientOptions`:
  - **`agent`** — Use the new `fetch` option to provide a custom fetch implementation with proxy or keep-alive support. For proxies, prefer the built-in `http.setGlobalProxyFromEnv()` or `NODE_USE_ENV_PROXY=1` (Node.js 24+). For advanced use cases:

    ```ts
    import { fetch, Agent } from "undici";
    const client = new WebClient(token, {
      fetch: (url, init) =>
        fetch(url, {
          ...init,
          dispatcher: new Agent({ keepAliveTimeout: 60_000 }),
        }),
    });
    ```
  - **`tls`** and **`TLSOptions`** — Configure TLS via a custom `fetch` implementation with an undici `Agent`, or use the `NODE_EXTRA_CA_CERTS` environment variable.
  - **`requestInterceptor`** and **`RequestInterceptor`** type — Wrap the `fetch` function to intercept or modify requests before they are sent.
  - **`adapter`** and **`AdapterConfig`** type — Use the `fetch` option instead.
  - **`RequestConfig`** type (was an alias for Axios' `InternalAxiosRequestConfig`) — Removed entirely.
  - **`attachOriginalToWebAPIRequestError`** option — Removed. The original error is now always available via the standard `cause` property on `WebAPIRequestError`.

  The dependencies `axios`, `form-data`, `is-electron`, and `is-stream` have been removed. The default `fetch` implementation is `globalThis.fetch` (available in Node.js 20+).

  New exported types for custom fetch implementations: `FetchFunction`, `FetchResponse`, `FetchRequestInit`, `FetchHeaders`.

- fc98c8c: Removed previously-deprecated API methods and their associated request/response types:
  - **`files.upload`** — Use `filesUploadV2` instead (available since v6.7). The `filesUploadV2` method handles the multi-step upload process automatically.
  - **`rtm.start`** — Use `rtm.connect` instead. The `rtm.start` method was deprecated by Slack in favor of the lighter-weight `rtm.connect`.
  - **`workflows.stepCompleted`**, **`workflows.stepFailed`**, **`workflows.updateStep`** — These methods supported the retired [Steps from Apps](https://api.slack.com/changelog/2023-08-workflow-steps-from-apps-step-back) feature (deprecated August 2023, retired September 2024). The `workflows.featured.*` and `admin.workflows.*` methods for the current Workflow Builder remain available.

### Minor Changes

- fc98c8c: feat: expand app manifest types — add `agent_view` and `assistant_view` features, recent agent events (`app_context_changed`, `assistant_thread_started`, `assistant_thread_context_changed`), optional OAuth scopes (`bot_optional`/`user_optional`), and event `metadata_subscriptions`

### Patch Changes

- bb49d99: fix: apply redact() to API response bodies in debug logs and recurse into nested objects, preventing tokens from leaking into logs when debug logging is enabled
- Updated dependencies [fc98c8c]
- Updated dependencies [fc98c8c]
  - @slack/logger@5.0.0
  - @slack/types@3.0.0

## 7.18.0

### Minor Changes

- 07744de: feat: make `thread_ts` optional for `assistant.threads.setSuggestedPrompts`

## 7.17.0

### Minor Changes

- 2085900: feat: expose public read-only `ts` getter on `ChatStreamer` for fallback to [`chat.update`](https://docs.slack.dev/reference/methods/chat.update) when a stream expires server-side

  ```js
  import { WebClient } from "@slack/web-api";

  const client = new WebClient(process.env.SLACK_BOT_TOKEN);

  const streamer = client.chatStream({
    channel: "C0123456789",
    thread_ts: "1700000001.123456",
    recipient_team_id: "T0123456789",
    recipient_user_id: "U0123456789",
  });

  await streamer.append({ markdown_text: "hello!" });
  // streamer.ts is now set after the first flush
  console.log(streamer.ts);

  await streamer.stop();
  ```

## 7.16.0

### Minor Changes

- 2814969: feat: add `highlight_type` to [`files.completeUploadExternal`](https://docs.slack.dev/reference/methods/files.completeUploadExternal) and [`filesUploadV2`](https://docs.slack.dev/tools/node-slack-sdk/web-api#upload-a-file) for optimistic rendering

  ```js
  import { WebClient } from "@slack/web-api";

  const client = new WebClient(process.env.SLACK_BOT_TOKEN);

  await client.filesUploadV2({
    channel_id: "C0123456789",
    file: "./image.png",
    filename: "image.png",
    title: "Image Upload",
    highlight_type: "png",
  });
  ```

## 7.15.2

### Patch Changes

- 4b6fe3a: feat: add authorship arguments - `icon_emoji`, `icon_url`, and `username` - to the [`assistant.threads.setStatus`](https://docs.slack.dev/reference/methods/assistant.threads.setStatus/) and [`chat.startStream`](https://docs.slack.dev/reference/methods/chat.startStream/) methods
- Updated dependencies [4f03ee8]
  - @slack/types@2.21.0

## 7.15.1

### Patch Changes

- 3a9c444: build(deps): bump minimum axios version to 1.15.0
- 175dcb8: Fix user-agent header to URI-encode characters outside the Latin-1 range, preventing errors when `process.title` contains non-ASCII characters

## 7.15.0

### Minor Changes

- 75649f4: feat: add support for apps.user.connection.update

### Patch Changes

- b8d922f: build: add support for node 24
- Updated dependencies [b8d922f]
- Updated dependencies [b8d922f]
  - @slack/logger@4.0.1
  - @slack/types@2.20.1

## 7.14.1

### Patch Changes

- 370cf22: chore(deps): bump axios to ^1.13.5

## 7.14.0

### Minor Changes

- 1fbce32: feat: add thinking steps support to streaming methods

  `chat.appendStream`, `chat.startStream`, and `chat.stopStream` now accept a `chunks` parameter for streaming structured content including markdown text, plan updates, and task updates.

  Related PRs:
  - [#2467](https://github.com/slackapi/node-slack-sdk/pull/2467) - accept chunks as arguments to chat.{start,append,stop}Stream methods
  - [#2470](https://github.com/slackapi/node-slack-sdk/pull/2470) - accept chunks as arguments to chat stream helper
  - [#2479](https://github.com/slackapi/node-slack-sdk/pull/2479) - add task display mode option to start of chat streams
  - [#2481](https://github.com/slackapi/node-slack-sdk/pull/2481) - export the chat streamer and related options from the package

  ### Example

  ```js
  const stream = new ChatStreamer(client, client.logger, {
    channel: CHANNEL_ID,
    thread_ts: threadTs,
  });

  await stream.append({
    chunks: [
      {
        type: "markdown_text",
        text: "**Hello!** I am starting to process your request...\n\n",
      },
    ],
  });

  await stream.append({
    chunks: [
      {
        type: "plan_update",
        title: "Processing tasks...",
      },
      {
        type: "task_update",
        id: "task-1",
        title: "Fetching data from API",
        status: "complete",
        output: "Successfully retrieved 42 records",
      },
    ],
  });

  await stream.stop({
    chunks: [
      {
        type: "markdown_text",
        text: "\n\n---\n\n✅ **All tasks completed successfully!**\n",
      },
    ],
  });
  ```

### Patch Changes

- 16a43ca: fix(web-api): add channel_id to canvases.create method
- Updated dependencies [f1fb7bf]
  - @slack/types@2.20.0
