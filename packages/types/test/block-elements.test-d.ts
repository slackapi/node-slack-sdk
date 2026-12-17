import { expectAssignable, expectError, expectType } from 'tsd';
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
  RichTextCitation,
  RichTextElement,
  RichTextFile,
  RichTextInput,
  RichTextListRecord,
  RichTextMessageMention,
  RichTextPreformatted,
  RichTextSalesforceDataField,
  RichTextSection,
  RichTextTag,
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

// RichTextCitation
// -- sad path
expectError<RichTextCitation>({
  type: 'citation',
  text: 'Source title',
  details: { citation_type: 'memory', memory_id: 'M123ABC456' },
}); // missing required url
expectError<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  details: { citation_type: 'memory', memory_id: 'M123ABC456' },
}); // missing required text
expectError<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  text: 'Source title',
}); // missing required details
expectError<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  text: 'Source title',
  details: { citation_type: 'external', app_name: 'Example app' },
}); // missing required external app_icon_url
expectError<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  text: 'Source title',
  details: { citation_type: 'file', descriptor: 'Team canvas' },
}); // missing required file file_id
expectError<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  text: 'Source title',
  details: { citation_type: 'memory' },
}); // missing required memory memory_id
expectError<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  text: 'Source title',
  details: { citation_type: 'message', channel: 'C123ABC456' },
}); // missing required message message_ts
expectError<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  text: 'Source title',
  details: { citation_type: 'web', title: 'Example page' },
}); // missing required web display_name
declare const richTextElement: RichTextElement;
expectType<boolean | undefined>(richTextElement.style?.bold); // style stays readable on the union
declare const richTextSection: RichTextSection;
expectAssignable<RichTextSection>({
  ...richTextSection,
  elements: richTextSection.elements.map((element) => ({ ...element, style: { ...element.style, bold: true } })),
}); // styling every element of a section still type-checks
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_section',
      elements: [
        {
          type: 'citation',
          url: 'https://example.com/source',
          text: 'Source title',
          index: 1,
          details: { citation_type: 'file', descriptor: 'Team canvas', file_id: 'F0ABCDEFG12' },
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
          type: 'citation',
          url: 'https://example.com/source',
          text: 'Source title',
          details: { citation_type: 'external', app_name: 'Example app', app_icon_url: 'https://example.com/icon.png' },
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
              type: 'citation',
              url: 'https://example.slack.com/archives/C123ABC456/p1712345678123456',
              text: 'Source title',
              details: { citation_type: 'message', channel: 'C123ABC456', message_ts: '1712345678.123456' },
            },
          ],
        },
      ],
    },
  ],
});
expectAssignable<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  text: 'Source title',
  details: { citation_type: 'memory', memory_id: 'M123ABC456' },
});
expectAssignable<RichTextCitation>({
  type: 'citation',
  url: 'https://example.com/source',
  text: 'Source title',
  index: 1,
  details: { citation_type: 'web', display_name: 'example.com', title: 'Example page', snippet: 'An example snippet' },
  from_llm: true,
  is_slack_url: false,
});

// RichTextFile
// -- sad path
expectError<RichTextFile>({ type: 'file' }); // missing required file_id
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_section', elements: [{ type: 'file', file_id: 'F123ABC456' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_quote', elements: [{ type: 'file', file_id: 'F123ABC456' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [{ type: 'rich_text_section', elements: [{ type: 'file', file_id: 'F123ABC456' }] }],
    },
  ],
});
expectAssignable<RichTextFile>({
  type: 'file',
  file_id: 'F123ABC456',
  style: { bold: true },
  text: 'Project plan',
  url: 'https://example.slack.com/files/U123ABC456/F123ABC456/project_plan.pdf',
  is_skill_invocation: false,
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

// RichTextListRecord
// -- sad path
expectError<RichTextListRecord>({ type: 'list_record' }); // missing required file_id
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_section', elements: [{ type: 'list_record', file_id: 'F123ABC456' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_quote', elements: [{ type: 'list_record', file_id: 'F123ABC456' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [{ type: 'rich_text_section', elements: [{ type: 'list_record', file_id: 'F123ABC456' }] }],
    },
  ],
});
expectAssignable<RichTextListRecord>({
  type: 'list_record',
  file_id: 'F123ABC456',
  record_id: 'Rec123ABC456',
  view_id: 'View123ABC456',
  style: { bold: true },
  text: 'Launch checklist',
  url: 'https://example.slack.com/lists/T123ABC456/F123ABC456?record_id=Rec123ABC456',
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

// RichTextSalesforceDataField
// -- sad path
expectError<RichTextSalesforceDataField>({ type: 'salesforce_data_field' }); // missing required salesforce_record_id
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_section',
      elements: [{ type: 'salesforce_data_field', salesforce_record_id: '001ABC456DEF789' }],
    },
  ],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_quote',
      elements: [{ type: 'salesforce_data_field', salesforce_record_id: '001ABC456DEF789' }],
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
          elements: [{ type: 'salesforce_data_field', salesforce_record_id: '001ABC456DEF789' }],
        },
      ],
    },
  ],
});
expectAssignable<RichTextSalesforceDataField>({
  type: 'salesforce_data_field',
  salesforce_record_id: '001ABC456DEF789',
  salesforce_field_label: 'Account Name',
  salesforce_field_api_name: 'Name',
  salesforce_include_field_label: true,
  style: { bold: true },
});

// RichTextStyleable
// -- sad path
expectError<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_section',
      elements: [{ type: 'text', text: 'Hello', style: { highlight: 'yes' } }], // highlight must be a boolean
    },
  ],
});
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_section',
      elements: [
        { type: 'text', text: 'Hello', style: { client_highlight: true, highlight: true, unlink: true } },
        { type: 'canvas', file_id: 'F123ABC456', style: { highlight: true } },
        { type: 'user', user_id: 'U123ABC456', style: { unlink: true } },
      ],
    },
  ],
});

// RichTextTag
// -- sad path
expectError<RichTextTag>({ type: 'tag' }); // missing required text
expectError<RichTextTag>({ type: 'tag', text: 'In progress', color: 'pink' }); // unsupported color
// -- happy path
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_section', elements: [{ type: 'tag', text: 'In progress' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [{ type: 'rich_text_quote', elements: [{ type: 'tag', text: 'In progress' }] }],
});
expectAssignable<RichTextBlock>({
  type: 'rich_text',
  elements: [
    {
      type: 'rich_text_list',
      style: 'bullet',
      elements: [{ type: 'rich_text_section', elements: [{ type: 'tag', text: 'In progress' }] }],
    },
  ],
});
expectAssignable<RichTextTag>({
  type: 'tag',
  text: 'In progress',
  color: 'blue',
  style: { bold: true },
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
