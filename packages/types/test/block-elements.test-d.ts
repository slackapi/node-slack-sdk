import { expectAssignable, expectError } from 'tsd';
import type {
  Button,
  Checkboxes,
  Overflow,
  RadioButtons,
  RichTextAttachmentMention,
  RichTextBlock,
  RichTextCanvas,
  RichTextCanvasMessageUnfurl,
  RichTextCanvasUserMention,
  RichTextInput,
  RichTextMessageMention,
  RichTextPreformatted,
  RichTextWorkflowMention,
  RichTextWorkObjectMention,
  StaticSelect,
  WorkflowButton,
} from '../src/index';

// RichTextAttachmentMention
// -- sad path
expectError<RichTextAttachmentMention>({ type: 'attachment_mention' }); // missing required url
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    { type: 'rich_text_section', elements: [{ type: 'attachment_mention', url: 'https://example.com/attachment' }] },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    { type: 'rich_text_quote', elements: [{ type: 'attachment_mention', url: 'https://example.com/attachment' }] },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [
        {
          type: 'rich_text_section',
          elements: [{ type: 'attachment_mention', url: 'https://example.com/attachment' }],
        },
      ],
    },
  ],
});
expectAssignable<RichTextAttachmentMention>({
  type: 'attachment_mention',
  url: 'https://example.com/attachment',
  text: 'Example attachment',
  app_id: 'A123ABC456',
  entity_id: 'E123ABC456',
  icon_url: 'https://example.com/icon.png',
  channel_id: 'C123ABC456',
  ts: '1712345678.123456',
  full_size_preview_enabled: true,
  icon_name: 'sf-record',
  reference_object_type: 'record',
  product_name: 'Google Docs',
  style: { bold: true },
});

// RichTextCanvas
// -- sad path
expectError<RichTextCanvas>({}); // missing type and file_id
expectError<RichTextCanvas>({ type: 'canvas' }); // missing required file_id
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_section', elements: [{ type: 'canvas', file_id: 'F123ABC456' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_quote', elements: [{ type: 'canvas', file_id: 'F123ABC456' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [{ type: 'rich_text_section', elements: [{ type: 'canvas', file_id: 'F123ABC456' }] }],
    },
  ],
});
expectAssignable<RichTextCanvas>({
  type: 'canvas',
  file_id: 'F123ABC456',
  label: 'Project plan',
  hide_title: false,
  section_id: 'section_1',
  style: { bold: true },
  text: 'Project plan',
  url: 'https://example.slack.com/docs/T123ABC456/F123ABC456',
  is_skill_invocation: false,
});

// RichTextCanvasMessageUnfurl
// -- sad path
expectError<RichTextCanvasMessageUnfurl>({ type: 'canvas_message_unfurl', root_message_channel: 'CABCDEFGHI' }); // missing required root_message_ts
expectError<RichTextCanvasMessageUnfurl>({ type: 'canvas_message_unfurl', root_message_ts: '1783613573' }); // missing required root_message_channel
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_section',
      elements: [{ type: 'canvas_message_unfurl', root_message_ts: '1783613573', root_message_channel: 'CABCDEFGHI' }],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_quote',
      elements: [{ type: 'canvas_message_unfurl', root_message_ts: '1783613573', root_message_channel: 'CABCDEFGHI' }],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [
        {
          type: 'rich_text_section',
          elements: [
            { type: 'canvas_message_unfurl', root_message_ts: '1783613573', root_message_channel: 'CABCDEFGHI' },
          ],
        },
      ],
    },
  ],
});
expectAssignable<RichTextCanvasMessageUnfurl>({
  type: 'canvas_message_unfurl',
  root_message_ts: '1783613573',
  root_message_channel: 'CABCDEFGHI',
  style: { bold: true },
});

// RichTextCanvasUserMention
// -- sad path
expectError<RichTextCanvasUserMention>({ type: 'canvas_user_mention' }); // missing required user_id
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_section', elements: [{ type: 'canvas_user_mention', user_id: 'U123ABC456' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_quote', elements: [{ type: 'canvas_user_mention', user_id: 'U123ABC456' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [{ type: 'rich_text_section', elements: [{ type: 'canvas_user_mention', user_id: 'U123ABC456' }] }],
    },
  ],
});
expectAssignable<RichTextCanvasUserMention>({
  type: 'canvas_user_mention',
  user_id: 'U123ABC456',
  thread_id: '1712345678.123456',
  style: { bold: true },
});

// RichTextInput — happy paths
expectAssignable<RichTextInput>({
  type: 'rich_text_input',
});
expectAssignable<RichTextInput>({
  type: 'rich_text_input',
  min_lines: 3,
});
expectAssignable<RichTextInput>({
  type: 'rich_text_input',
  max_lines: 16,
});
expectAssignable<RichTextInput>({
  type: 'rich_text_input',
  min_lines: 3,
  max_lines: 16,
});

// RichTextInput — sad paths
expectError<RichTextInput>({
  type: 'rich_text_input',
  min_lines: '3', // Minimum should be integer
});
expectError<RichTextInput>({
  type: 'rich_text_input',
  max_lines: '16',
});

// RichTextMessageMention
// -- sad path
expectError<RichTextMessageMention>({ type: 'message_mention', message_ts: '1720710212.123456' }); // missing required channel_id
expectError<RichTextMessageMention>({ type: 'message_mention', channel_id: 'C123ABC456' }); // missing required message_ts
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_section',
      elements: [{ type: 'message_mention', channel_id: 'C123ABC456', message_ts: '1720710212.123456' }],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_quote',
      elements: [{ type: 'message_mention', channel_id: 'C123ABC456', message_ts: '1720710212.123456' }],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [
        {
          type: 'rich_text_section',
          elements: [{ type: 'message_mention', channel_id: 'C123ABC456', message_ts: '1720710212.123456' }],
        },
      ],
    },
  ],
});
expectAssignable<RichTextMessageMention>({
  type: 'message_mention',
  channel_id: 'C123ABC456',
  message_ts: '1720710212.123456',
  author_id: 'U123ABC456',
  thread_ts: '1720710212.123456',
  style: { bold: true },
  text: 'Example message',
  url: 'https://example.slack.com/archives/C123ABC456/p1720710212123456',
});

// RichTextPreformatted
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_preformatted',
      elements: [{ type: 'text', text: 'print("Hello world")' }],
      border: 0,
      language: 'python',
    },
  ],
});
expectAssignable<RichTextPreformatted>({
  type: 'rich_text_preformatted',
  elements: [{ type: 'text', text: 'print("Hello world")' }],
  language: 'python',
});

// RichTextWorkObjectMention
// -- sad path
expectError<RichTextWorkObjectMention>({
  type: 'work_object_mention',
  app_id: 'A123ABC456',
  text: 'Work object',
  url: 'https://example.com/work-object',
}); // missing required entity_id
expectError<RichTextWorkObjectMention>({
  type: 'work_object_mention',
  entity_id: 'E123ABC456',
  text: 'Work object',
  url: 'https://example.com/work-object',
}); // missing required app_id
expectError<RichTextWorkObjectMention>({
  type: 'work_object_mention',
  entity_id: 'E123ABC456',
  app_id: 'A123ABC456',
  url: 'https://example.com/work-object',
}); // missing required text
expectError<RichTextWorkObjectMention>({
  type: 'work_object_mention',
  entity_id: 'E123ABC456',
  app_id: 'A123ABC456',
  text: 'Work object',
}); // missing required url
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_section',
      elements: [
        {
          type: 'work_object_mention',
          entity_id: 'E123ABC456',
          app_id: 'A123ABC456',
          text: 'Work object',
          url: 'https://example.com/work-object',
        },
      ],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_quote',
      elements: [
        {
          type: 'work_object_mention',
          entity_id: 'E123ABC456',
          app_id: 'A123ABC456',
          text: 'Work object',
          url: 'https://example.com/work-object',
        },
      ],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [
        {
          type: 'rich_text_section',
          elements: [
            {
              type: 'work_object_mention',
              entity_id: 'E123ABC456',
              app_id: 'A123ABC456',
              text: 'Work object',
              url: 'https://example.com/work-object',
            },
          ],
        },
      ],
    },
  ],
});
expectAssignable<RichTextWorkObjectMention>({
  type: 'work_object_mention',
  entity_id: 'E123ABC456',
  app_id: 'A123ABC456',
  text: 'Work object',
  url: 'https://example.com/work-object',
  icon_url: 'https://example.com/icon.png',
  full_size_preview_enabled: true,
  product_name: 'Example product',
  style: { bold: true },
});

// RichTextWorkflowMention
// -- sad path
expectError<RichTextWorkflowMention>({
  type: 'workflow_mention',
  function_trigger_id: 'Ft123ABC456',
  text: 'Run workflow',
}); // missing required workflow_id
expectError<RichTextWorkflowMention>({
  type: 'workflow_mention',
  workflow_id: 'Wf123ABC456',
  text: 'Run workflow',
}); // missing required function_trigger_id
expectError<RichTextWorkflowMention>({
  type: 'workflow_mention',
  workflow_id: 'Wf123ABC456',
  function_trigger_id: 'Ft123ABC456',
}); // missing required text
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_section',
      elements: [
        {
          type: 'workflow_mention',
          workflow_id: 'Wf123ABC456',
          function_trigger_id: 'Ft123ABC456',
          text: 'Run workflow',
        },
      ],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_quote',
      elements: [
        {
          type: 'workflow_mention',
          workflow_id: 'Wf123ABC456',
          function_trigger_id: 'Ft123ABC456',
          text: 'Run workflow',
        },
      ],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [
        {
          type: 'rich_text_section',
          elements: [
            {
              type: 'workflow_mention',
              workflow_id: 'Wf123ABC456',
              function_trigger_id: 'Ft123ABC456',
              text: 'Run workflow',
            },
          ],
        },
      ],
    },
  ],
});
expectAssignable<RichTextWorkflowMention>({
  type: 'workflow_mention',
  workflow_id: 'Wf123ABC456',
  function_trigger_id: 'Ft123ABC456',
  text: 'Run workflow',
  url: 'https://example.com/workflow',
  channel_id: 'C123ABC456',
  ts: '1720710212.123456',
  style: { bold: true },
});

// WorkflowButton happy path
expectAssignable<WorkflowButton>({
  type: 'workflow_button',
  text: {
    type: 'plain_text',
    text: 'Run workflow',
  },
  action_id: 'run_workflow',
  workflow: {
    trigger: {
      url: 'https://example.com/trigger',
    },
  },
});

// Button with agent prompt and visibility fields
expectAssignable<Button>({
  type: 'button',
  text: {
    type: 'plain_text',
    text: 'Summarize with Slackbot',
  },
  action_id: 'summarize_incident',
  agent_prompt: 'Summarize this incident and suggest next steps.',
  agent_prompt_display: 'Summarize this incident',
  visible_to_user_ids: ['U123456'],
});

// Checkboxes option with a mrkdwn description
expectAssignable<Checkboxes>({
  type: 'checkboxes',
  options: [
    {
      value: 'A2',
      text: {
        type: 'plain_text',
        text: 'Checkbox 2',
      },
      description: {
        type: 'mrkdwn',
        text: '*A description of option two*',
      },
    },
  ],
});

// RadioButtons option with a mrkdwn description
expectAssignable<RadioButtons>({
  type: 'radio_buttons',
  options: [
    {
      value: 'A2',
      text: {
        type: 'plain_text',
        text: 'Radio 2',
      },
      description: {
        type: 'mrkdwn',
        text: '*A description of option two*',
      },
    },
  ],
});

// Overflow option descriptions are plain_text only
expectError<Overflow>({
  type: 'overflow',
  options: [
    {
      value: 'A2',
      text: {
        type: 'plain_text',
        text: 'Option 2',
      },
      description: {
        type: 'mrkdwn',
        text: '*A description of option two*',
      },
    },
  ],
});

// StaticSelect option descriptions are plain_text only
expectError<StaticSelect>({
  type: 'static_select',
  options: [
    {
      value: 'A2',
      text: {
        type: 'plain_text',
        text: 'Option 2',
      },
      description: {
        type: 'mrkdwn',
        text: '*A description of option two*',
      },
    },
  ],
});
