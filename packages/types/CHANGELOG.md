# @slack/types

## 3.7.0

### Minor Changes

- 9825082: feat(types): add the [`entity_comments_requested`](https://docs.slack.dev/reference/events/entity_comments_requested) event interface
- a16d949: feat(types): add the [`managed_app_deleted`](https://docs.slack.dev/reference/events/managed_app_deleted) event interface
- 9e9a996: feat(types): add the [`user_guest_status_changed`](https://docs.slack.dev/reference/events/user_guest_status_changed) event interface

### Patch Changes

- da2bb80: fix(types): export the [`entity_details_requested`](https://docs.slack.dev/reference/events/entity_details_requested) event interface

## 3.6.0

### Minor Changes

- 9690ab9: feat(types): add `subtext` to the [`card`](https://docs.slack.dev/reference/block-kit/blocks/card-block) block
- c381664: feat(types): add the `show_search_input` field to the [`static_select`](https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element#static_select) element

### Patch Changes

- b6f53a0: docs(types): match the `LayoutItem` `block` description to the [`layout`](https://docs.slack.dev/reference/block-kit/blocks/layout-block) block reference, which states the 15 child block limit on its own instead of as a result of the allowed child block types
- c6a7613: docs(types): note in the `SlackIcon` description that a [`task_card`](https://docs.slack.dev/reference/block-kit/blocks/task-card-block) block takes one in its `icon` field, matching the [Slack icon object](https://docs.slack.dev/reference/block-kit/composition-objects/slack-icon-object) reference

## 3.5.0

### Minor Changes

- 445b3f5: feat(types): add the [`citation`](https://docs.slack.dev/reference/block-kit/block-elements/citation-element) rich text element
- e04ed73: feat(types): add the [`file`](https://docs.slack.dev/reference/block-kit/block-elements/file-element) rich text element
- 585a4b1: feat(types): add the [`list_record`](https://docs.slack.dev/reference/block-kit/block-elements/list-record-element) rich text element
- cae133b: feat(types): add the [`salesforce_data_field`](https://docs.slack.dev/reference/block-kit/block-elements/salesforce-data-field-element) rich text element
- e020555: feat(types): add the [`tag`](https://docs.slack.dev/reference/block-kit/block-elements/tag-element) rich text element
- dfe2172: feat(types): add the `highlight`, `client_highlight` and `unlink` style keys to rich text elements, such as the [`text`](https://docs.slack.dev/reference/block-kit/block-elements/text-element) element, with the style object exported as `RichTextStyle`. Code that lists every key of a rich text `style` now includes these three.

## 3.4.0

### Minor Changes

- 8a08b6c: feat(types): add the [`attachment_mention`](https://docs.slack.dev/reference/block-kit/block-elements/attachment-mention-element) rich text element
- 1256030: feat(types): add the rich text [`canvas`](https://docs.slack.dev/reference/block-kit/block-elements/canvas-element) element
- 65a2378: feat(types): add the [`canvas_message_unfurl`](https://docs.slack.dev/reference/block-kit/block-elements/canvas-message-unfurl-element) rich text element
- 7f950fd: feat(types): add the [`canvas_user_mention`](https://docs.slack.dev/reference/block-kit/block-elements/canvas-user-mention-element) rich text element
- 4e2ef3d: feat(types): support `action_cell` cells in [`data_table`](https://docs.slack.dev/reference/block-kit/blocks/data-table-block) block rows with the new `ActionCellElement` type
- 19faf56: feat: add `DataVisualizationBlock` type for the [`data_visualization`](https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block) Block Kit block
- b19a9de: feat(types): add the [`layout`](https://docs.slack.dev/reference/block-kit/blocks/layout-block) block
- 51e2909: feat(types): add the [`message_mention`](https://docs.slack.dev/reference/block-kit/block-elements/message-mention-element) rich text element
- 812f5d5: feat(types): add the [Slack icon](https://docs.slack.dev/reference/block-kit/composition-objects/slack-icon-object) composition object, the `slack_icon` field of the [`card`](https://docs.slack.dev/reference/block-kit/blocks/card-block) block, and the `icon` field of the [`task_card`](https://docs.slack.dev/reference/block-kit/blocks/task-card-block) block
- f1319e1: feat(types): add the `language` field to the [`rich_text_preformatted`](https://docs.slack.dev/reference/block-kit/block-elements/rich-text-preformatted-element) element for syntax highlighting
- 8bb1a82: feat(types): add the `hide_title` and `icon` fields to the [`task_update`](https://docs.slack.dev/reference/methods/chat.appendStream#task_update-chunks) streaming chunk
- 813e5d2: feat(types): add the [`work_object_mention`](https://docs.slack.dev/reference/block-kit/block-elements/work-object-mention-element) rich text element
- 368c39f: feat(types): add the [`workflow_mention`](https://docs.slack.dev/reference/block-kit/block-elements/workflow-mention-element) rich text element

### Patch Changes

- 537e25b: docs(types): match the `AuthProviderBlock` field descriptions to the [`auth_provider`](https://docs.slack.dev/reference/block-kit/blocks/auth-provider-block) block reference, where the **Connect** and **Disconnect** buttons use the fixed `auth_provider_connect` and `auth_provider_disconnect` action IDs and send the provider as their `value`
- 6afed79: fix(types): allow a [`layout`](https://docs.slack.dev/reference/block-kit/blocks/layout-block) block as a [`container`](https://docs.slack.dev/reference/block-kit/blocks/container-block) child block

## 3.3.1

### Patch Changes

- fd8f6dd: Add the optional `bot_profile` field to `ThreadBroadcastMessageEvent`.
- bce2a92: Add the optional `bot_id` field to `ThreadBroadcastMessageEvent`.

## 3.3.0

### Minor Changes

- 1fabb45: feat(types): add [`AuthProviderBlock`](https://docs.slack.dev/reference/block-kit/blocks/auth-provider-block) block interface
- 7c310ea: feat(types): add the [`user_connection`](https://docs.slack.dev/reference/events/user_connection) and [`user_connection_status_requested`](https://docs.slack.dev/reference/events/user_connection_status_requested) event interfaces

### Patch Changes

- 6f6fbd1: fix(types): add the `agent_prompt`, `agent_prompt_display`, and `visible_to_user_ids` fields to the [`Button`](https://docs.slack.dev/reference/block-kit/block-elements/button-element) block element
- e02e7fe: fix: add the `files`, `upload`, `display_as_bot`, and `parent_user_id` fields to `ThreadBroadcastMessageEvent`

## 3.2.0

### Minor Changes

- ca6f416: feat(types): add [`ContainerBlock`](https://docs.slack.dev/reference/block-kit/blocks/container-block/) block interface
- abf184e: feat: add the [`data_table`](https://docs.slack.dev/reference/block-kit/blocks/data-table-block) Block Kit block type (`DataTableBlock`)
- d420d00: feat: allow `raw_number` cells in [`TableBlock`](https://docs.slack.dev/reference/block-kit/blocks/table-block) rows (adds `RawNumberElement`)
- 52eeb05: feat(types): add optional `action_id` property to the [`WorkflowButton`](https://docs.slack.dev/reference/block-kit/block-elements/workflow-button-element) block element

## 3.1.0

### Minor Changes

- 916d8e9: feat(types): add [`agent_session_stopped`](https://docs.slack.dev/reference/events/agent_session_stopped) and [`agent_session_title_changed`](https://docs.slack.dev/reference/events/agent_session_title_changed) events
- f5e9a01: feat(types): add optional `min_lines` and `max_lines` properties to `RichTextInput` element

## 3.0.0

### Major Changes

- fc98c8c: Drop Node.js 18 support. The minimum supported Node.js version is now 20.

## 2.22.0

### Minor Changes

- 50828f5: feat: add the `app_context_changed` event type for agent [active view context](https://docs.slack.dev/ai/agent-context-management/#active-view-context)

## 2.21.1

### Patch Changes

- 5bc7685: Add `BlocksChunk` type for passing Block Kit blocks within streaming messages
- 9fa2921: Align Alert, Card, and Carousel block type descriptions with official documentation

## 2.21.0

### Minor Changes

- 4f03ee8: feat(types): add [Card](https://docs.slack.dev/reference/block-kit/blocks/card-block/), [Carousel](https://docs.slack.dev/reference/block-kit/blocks/carousel-block), and [Alert](https://docs.slack.dev/reference/block-kit/blocks/alert-block) block types

## 2.20.1

### Patch Changes

- b8d922f: build: add support for node 24

## 2.20.0

### Minor Changes

- f1fb7bf: feat: add thinking steps types

  Added types for Thinking Steps features:
  - **Block types**: `PlanBlock` and `TaskCard` for displaying task progress in messages
  - **Chunk types**: `MarkdownTextChunk`, `PlanUpdateChunk`, `TaskUpdateChunk` for streaming
  - **Source types**: `UrlSourceElements` for displaying sources within task cards

  Related PRs:
  - [#2471](https://github.com/slackapi/node-slack-sdk/pull/2471) - add task_card and plan blocks

  ### Example

  ```js
  await client.chat.postMessage({
    channel: CHANNEL_ID,
    text: "Task progress update",
    blocks: [
      {
        type: "plan",
        plan_id: "plan-123",
        title: "My Task",
        tasks: [
          {
            type: "task_card",
            task_id: "task-124",
            title: "Task 1",
            status: "complete",
          },
          {
            type: "task_card",
            task_id: "task-125",
            title: "Task 2",
            status: "pending",
          },
        ],
      },
    ],
  });
  ```
