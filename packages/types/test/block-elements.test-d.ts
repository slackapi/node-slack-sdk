import { expectAssignable, expectError } from 'tsd';
import type {
  Button,
  RichTextBlock,
  RichTextCanvas,
  RichTextInput,
  RichTextMessageMention,
  WorkflowButton,
} from '../src/index';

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
