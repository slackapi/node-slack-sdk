import { expectAssignable, expectError } from 'tsd';
import type {
  AlertBlock,
  AuthProviderBlock,
  CardBlock,
  CarouselBlock,
  ContainerBlock,
  DataTableBlock,
  DataVisualizationAxisConfig,
  DataVisualizationBlock,
  DataVisualizationChart,
  DataVisualizationDataPoint,
  DataVisualizationPieSegment,
  DataVisualizationSeries,
  KnownBlock,
  LayoutBlock,
  QuestionBlock,
  QuestionBlockAnswer,
  QuestionBlockOption,
  QuestionBlockQuestion,
  TableBlock,
  TaskCardBlock,
} from '../src/index';

// CardBlock
// -- sad path
expectError<CardBlock>({}); // missing type
expectError<CardBlock>({ type: 'card', title: { type: 'plain_text', text: 'wrong type' } }); // title must be mrkdwn
expectError<CardBlock>({ type: 'card', slack_icon: { type: 'icon', name: 'unknown' } }); // unknown icon name
// -- happy path
expectAssignable<CardBlock>({
  type: 'card',
  title: { type: 'mrkdwn', text: 'Deploys' },
  slack_icon: { type: 'icon', name: 'rocket' },
});
expectAssignable<CardBlock>({ type: 'card' });
expectAssignable<CardBlock>({
  type: 'card',
  title: { type: 'mrkdwn', text: 'Title' },
});
expectAssignable<CardBlock>({
  type: 'card',
  icon: { type: 'image', image_url: 'https://example.com/icon.png', alt_text: 'icon' },
  title: { type: 'mrkdwn', text: 'Lumon Industries' },
  subtitle: { type: 'mrkdwn', text: 'Committed to work-life balance' },
  hero_image: { type: 'image', image_url: 'https://example.com/hero.png', alt_text: 'hero' },
  body: { type: 'mrkdwn', text: 'Please enjoy each card equally.' },
  actions: [{ type: 'button', text: { type: 'plain_text', text: 'Click' }, action_id: 'btn' }],
});
expectAssignable<CardBlock>({
  type: 'card',
  body: { type: 'mrkdwn', text: 'Please enjoy each card equally.' },
  subtext: { type: 'plain_text', text: '12 people accepted' },
});
expectAssignable<CardBlock>({
  type: 'card',
  body: { type: 'mrkdwn', text: 'Please enjoy each card equally.' },
  subtext: { type: 'mrkdwn', text: '*12* people accepted' },
});
expectAssignable<KnownBlock>({ type: 'card', body: { type: 'mrkdwn', text: 'hi' } });

// AlertBlock
// -- sad path
expectError<AlertBlock>({}); // missing type and text
expectError<AlertBlock>({ type: 'alert' }); // missing required text
// -- happy path
expectAssignable<AlertBlock>({
  type: 'alert',
  text: { type: 'mrkdwn', text: 'Something happened' },
});
expectAssignable<AlertBlock>({
  type: 'alert',
  text: { type: 'plain_text', text: 'Simple alert' },
  level: 'warning',
});
expectAssignable<KnownBlock>({
  type: 'alert',
  text: { type: 'mrkdwn', text: 'Notice' },
  level: 'error',
});

// AuthProviderBlock
// -- sad path
expectError<AuthProviderBlock>({}); // missing type, value, name, and is_connected
expectError<AuthProviderBlock>({
  type: 'auth_provider',
  value: 'lumon',
  name: { type: 'plain_text', text: 'Lumon' },
}); // missing required is_connected
expectError<AuthProviderBlock>({
  type: 'auth_provider',
  value: 'lumon',
  name: { type: 'mrkdwn', text: 'Lumon' },
  is_connected: false,
}); // name must be plain_text
expectError<AuthProviderBlock>({
  type: 'auth_provider',
  value: 'lumon',
  name: { type: 'plain_text', text: 'Lumon' },
  is_connected: true,
  accessory: { type: 'button', text: { type: 'plain_text', text: 'Disconnect' }, action_id: 'disconnect' },
}); // accessory must be an overflow menu
// -- happy path
expectAssignable<AuthProviderBlock>({
  type: 'auth_provider',
  value: 'lumon',
  name: { type: 'plain_text', text: 'Lumon' },
  is_connected: false,
  auth_url: 'https://lumon.example.com/oauth',
});
expectAssignable<AuthProviderBlock>({
  type: 'auth_provider',
  block_id: 'lumon_connection',
  value: 'lumon',
  name: { type: 'plain_text', text: 'Lumon' },
  is_connected: true,
  description: { type: 'plain_text', text: 'Sync your refinement progress' },
  icon_url: 'https://lumon.example.com/icon.png',
  auth_url: 'https://lumon.example.com/oauth',
  disconnect_url: 'https://lumon.example.com/disconnect',
  connected_identity: { type: 'plain_text', text: 'mark.s@lumon.example.com' },
  connected_context: { type: 'plain_text', text: 'Macrodata Refinement' },
  accessory: {
    type: 'overflow',
    action_id: 'lumon_menu',
    options: [{ text: { type: 'plain_text', text: 'Disconnect' }, value: 'disconnect' }],
  },
  fallback: [{ type: 'section', text: { type: 'mrkdwn', text: 'Connected to *Lumon*' } }],
});
expectAssignable<KnownBlock>({
  type: 'auth_provider',
  value: 'lumon',
  name: { type: 'plain_text', text: 'Lumon' },
  is_connected: false,
});

// CarouselBlock
// -- sad path
expectError<CarouselBlock>({}); // missing type and elements
expectError<CarouselBlock>({ type: 'carousel' }); // missing required elements
// -- happy path
expectAssignable<CarouselBlock>({
  type: 'carousel',
  elements: [{ type: 'card', title: { type: 'mrkdwn', text: 'Card 1' } }],
});
expectAssignable<CarouselBlock>({
  type: 'carousel',
  elements: [
    { type: 'card', title: { type: 'mrkdwn', text: 'Card 1' } },
    { type: 'card', body: { type: 'mrkdwn', text: 'Card 2 body' } },
  ],
});
expectAssignable<KnownBlock>({
  type: 'carousel',
  elements: [{ type: 'card' }],
});

// ContainerBlock
// -- sad path
expectError<ContainerBlock>({}); // missing type and child_blocks
expectError<ContainerBlock>({ type: 'container' }); // missing required child_blocks
// -- happy path
expectAssignable<ContainerBlock>({
  type: 'container',
  child_blocks: [
    { type: 'layout', label: 'Deal summary', rows: [{ items: [{ block: { type: 'rich_text', elements: [] } }] }] },
  ],
});
expectAssignable<ContainerBlock>({
  type: 'container',
  title: { type: 'plain_text', text: 'My Container' },
  child_blocks: [{ type: 'divider' }],
});
expectAssignable<ContainerBlock>({
  type: 'container',
  title: { type: 'plain_text', text: 'Full Container' },
  subtitle: { type: 'plain_text', text: 'A subtitle' },
  child_blocks: [{ type: 'section', text: { type: 'mrkdwn', text: 'Content' } }, { type: 'divider' }],
  width: 'wide',
  icon: { type: 'image', image_url: 'https://example.com/icon.png', alt_text: 'icon' },
  is_collapsible: true,
  default_collapsed: true,
});
expectAssignable<ContainerBlock>({
  type: 'container',
  rich_text_title: {
    type: 'rich_text',
    elements: [{ type: 'rich_text_section', elements: [{ type: 'text', text: 'Rich Title' }] }],
  },
  child_blocks: [{ type: 'divider' }],
});
expectAssignable<ContainerBlock>({
  type: 'container',
  title: { type: 'plain_text', text: 'Divider' },
  child_blocks: [{ type: 'divider' }],
  has_header_divider: true,
});
expectAssignable<KnownBlock>({
  type: 'container',
  title: { type: 'plain_text', text: 'Known' },
  child_blocks: [{ type: 'divider' }],
});

// DataVisualizationBlock
// -- sad path
expectError<DataVisualizationBlock>({}); // missing type, title and chart
expectError<DataVisualizationBlock>({ type: 'data_visualization', title: 'Sales' }); // missing required chart
expectError<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Sales',
  chart: { type: 'pie' }, // pie chart missing required segments
});
expectError<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Sales',
  chart: { type: 'bar', series: [{ name: 'Q1', data: [{ label: 'Jan', value: 1 }] }] }, // series chart missing axis_config
});
expectError<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Sales',
  chart: { type: 'area', series: [{ name: 'Q1', data: [{ label: 'Jan', value: 1 }] }] }, // series chart missing axis_config
});
expectError<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Sales',
  chart: { type: 'line', series: [{ name: 'Q1', data: [{ label: 'Jan', value: 1 }] }] }, // series chart missing axis_config
});
expectError<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Sales',
  chart: { type: 'bar', series: [{ name: 'Q1', data: [{ label: 'Jan', value: 1 }] }], axis_config: {} }, // axis_config missing categories
});
expectError<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Sales',
  chart: { type: 'line', series: [{ name: 'Q1', data: [{ label: 'Jan' }] }], axis_config: { categories: ['Jan'] } }, // data point missing value
});
expectError<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Sales',
  chart: { type: 'scatter', segments: [{ label: 'A', value: 1 }] }, // unknown chart type
});
// -- happy path
expectAssignable<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Revenue by region',
  chart: {
    type: 'pie',
    segments: [
      { label: 'North', value: 40 },
      { label: 'South', value: 60 },
    ],
  },
});
expectAssignable<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Quarterly revenue',
  block_id: 'viz_1',
  chart: {
    type: 'bar',
    series: [
      {
        name: 'Product A',
        data: [
          { label: 'Q1', value: 10 },
          { label: 'Q2', value: 20 },
        ],
      },
      {
        name: 'Product B',
        data: [
          { label: 'Q1', value: 5 },
          { label: 'Q2', value: -3 },
        ],
      },
    ],
    axis_config: { categories: ['Q1', 'Q2'], x_label: 'Quarter', y_label: 'Revenue' },
  },
});
expectAssignable<DataVisualizationBlock>({
  type: 'data_visualization',
  title: 'Daily active users',
  chart: {
    type: 'area',
    series: [
      { name: 'Free tier', data: [{ label: 'Mon', value: 12000 }] },
      { name: 'Paid tier', data: [{ label: 'Mon', value: 4500 }] },
    ],
    axis_config: { categories: ['Mon'], x_label: 'Day', y_label: 'Users' },
  },
});
expectAssignable<DataVisualizationAxisConfig>({ categories: ['Jan'], x_label: 'Month' });
expectAssignable<DataVisualizationDataPoint>({ label: 'Jan', value: 1 });
expectAssignable<DataVisualizationPieSegment>({ label: 'A', value: 1 });
expectAssignable<DataVisualizationSeries>({ name: 'Q1', data: [{ label: 'Jan', value: 1 }] });
expectAssignable<DataVisualizationChart>({ type: 'pie', segments: [{ label: 'A', value: 1 }] });
expectAssignable<KnownBlock>({
  type: 'data_visualization',
  title: 'Trend',
  chart: {
    type: 'line',
    series: [{ name: 'Users', data: [{ label: 'Mon', value: 1 }] }],
    axis_config: { categories: ['Mon'] },
  },
});

// DataTableBlock
// -- sad path
expectError<DataTableBlock>({}); // missing type, rows, and caption
expectError<DataTableBlock>({ type: 'data_table' }); // missing required rows and caption
expectError<DataTableBlock>({
  type: 'data_table',
  rows: [[{ type: 'raw_text', text: 'Name' }]],
}); // missing required caption
expectError<DataTableBlock>({
  type: 'data_table',
  caption: 'A list of fruit and their quantities',
}); // missing required rows
expectError<DataTableBlock>({
  type: 'data_table',
  caption: 'A list of tasks',
  rows: [
    [{ type: 'raw_text', text: 'Action' }],
    [{ type: 'action_cell', fallback: { type: 'raw_text', text: 'Open' } }],
  ],
}); // action_cell missing required element
// -- happy path
expectAssignable<DataTableBlock>({
  type: 'data_table',
  caption: 'A list of fruit and their quantities',
  rows: [
    [
      { type: 'raw_text', text: 'Fruit' },
      { type: 'raw_text', text: 'Quantity' },
    ],
    [
      { type: 'raw_text', text: 'Apples' },
      { type: 'raw_number', value: 12, text: '12' },
    ],
  ],
});
expectAssignable<DataTableBlock>({
  type: 'data_table',
  caption: 'A list of users',
  block_id: 'users_table',
  page_size: 10,
  row_header_column_index: 0,
  rows: [
    [
      { type: 'raw_text', text: 'User' },
      { type: 'raw_text', text: 'Bio' },
    ],
    [
      { type: 'raw_text', text: 'Mark' },
      { type: 'rich_text', elements: [{ type: 'rich_text_section', elements: [{ type: 'text', text: 'Founder' }] }] },
    ],
  ],
});
expectAssignable<DataTableBlock>({
  type: 'data_table',
  caption: 'A list of tasks',
  rows: [
    [
      { type: 'raw_text', text: 'Task' },
      { type: 'raw_text', text: 'Action' },
    ],
    [
      { type: 'raw_text', text: 'Write docs' },
      {
        type: 'action_cell',
        element: {
          type: 'button',
          text: { type: 'plain_text', text: 'Mark done' },
          action_id: 'mark_done',
          value: 'task_123',
        },
        fallback: { type: 'raw_text', text: 'Open' },
      },
    ],
  ],
});
expectAssignable<DataTableBlock>({
  type: 'data_table',
  caption: 'A list of tasks',
  rows: [
    [
      { type: 'raw_text', text: 'Task' },
      { type: 'raw_text', text: 'Action' },
    ],
    [
      { type: 'raw_text', text: 'Write docs' },
      {
        type: 'action_cell',
        element: {
          type: 'button',
          text: { type: 'plain_text', text: 'Mark done' },
          action_id: 'mark_done',
          value: 'task_123',
        },
      },
    ],
  ],
});
expectAssignable<KnownBlock>({
  type: 'data_table',
  caption: 'A minimal table',
  rows: [[{ type: 'raw_text', text: 'Header' }], [{ type: 'raw_text', text: 'Value' }]],
});

// LayoutBlock
// -- sad path
expectError<LayoutBlock>({}); // missing type, label and rows
expectError<LayoutBlock>({ type: 'layout', rows: [] }); // missing required label
expectError<LayoutBlock>({ type: 'layout', label: 'Deal stage and amount' }); // missing required rows
expectError<LayoutBlock>({ type: 'layout', label: 'Deal stage and amount', rows: [{}] }); // row missing items
expectError<LayoutBlock>({ type: 'layout', label: 'Deal stage and amount', rows: [{ items: [{}] }] }); // item missing block
expectError<LayoutBlock>({
  type: 'layout',
  label: 'Deal stage and amount',
  rows: [{ items: [{ block: { type: 'markdown', text: '**Stage**' } }] }], // markdown is not an allowed child block
});
expectError<LayoutBlock>({
  type: 'layout',
  label: 'Deal stage and amount',
  rows: [{ items: [{ block: { type: 'divider' }, width: 'full' }] }], // unknown width
});
expectError<LayoutBlock>({
  type: 'layout',
  label: 'Deal stage and amount',
  rows: [{ items: [{ block: { type: 'divider' }, horizontal_alignment: 'left' }] }], // unknown horizontal_alignment
});
expectError<LayoutBlock>({
  type: 'layout',
  label: 'Deal stage and amount',
  rows: [{ items: [{ block: { type: 'divider' } }] }],
  grid_lines: 'columns', // unknown grid_lines
});
// -- happy path
expectAssignable<LayoutBlock>({
  type: 'layout',
  block_id: 'deal_summary_layout',
  label: 'Deal summary for Borant Corp',
  is_label_visible: true,
  rows: [
    {
      items: [
        { block: { type: 'section', text: { type: 'mrkdwn', text: '*Stage*\nNegotiation' } } },
        { block: { type: 'section', text: { type: 'mrkdwn', text: '*Amount*\n$125,000' } } },
        { block: { type: 'section', text: { type: 'mrkdwn', text: '*Close*\n2026-08-15' } } },
      ],
    },
    {
      items: [
        {
          block: {
            type: 'section',
            text: { type: 'mrkdwn', text: '*Next Steps*\nSchedule sponsor meeting and finalize agreement' },
          },
        },
      ],
    },
    {
      items: [
        {
          width: 'narrow',
          horizontal_alignment: 'end',
          block: {
            type: 'actions',
            elements: [
              { type: 'button', text: { type: 'plain_text', text: 'View in Salesforce' }, style: 'primary' },
              { type: 'button', text: { type: 'plain_text', text: 'Update Stage' }, style: 'danger' },
            ],
          },
        },
      ],
    },
  ],
});
expectAssignable<LayoutBlock>({
  type: 'layout',
  label: 'Deal summary for Borant Corp',
  rows: [{ items: [{ block: { type: 'section', text: { type: 'mrkdwn', text: '*Stage*\nNegotiation' } } }] }],
  grid_lines: 'rows',
  fallback: [
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Deal summary for Borant Corp*\nStage: Negotiation · Amount: $125,000 · Close: 2026-10-15',
      },
    },
  ],
});
expectAssignable<KnownBlock>({
  type: 'layout',
  label: 'Deal stage and amount',
  rows: [
    {
      items: [
        { block: { type: 'section', text: { type: 'mrkdwn', text: '*Stage*\nNegotiation' } } },
        { block: { type: 'section', text: { type: 'mrkdwn', text: '*Amount*\n$125,000' } } },
      ],
    },
  ],
});

// QuestionBlock
// -- sad path
expectError<QuestionBlock>({}); // missing type and questions
expectError<QuestionBlock>({ type: 'question' }); // missing required questions
expectError<QuestionBlock>({
  type: 'question',
  questions: [{ question: 'Which environment should I deploy the web app to?', options: [] }],
}); // question missing required header
expectError<QuestionBlockQuestion>({
  question: 'Which environment should I deploy the web app to?',
  header: 'Environment',
}); // question missing required options
expectError<QuestionBlockOption>({ description: 'Deploy to staging for the QA team to review.' }); // option missing required label
expectError<QuestionBlockAnswer>({ question: 'Which environment should I deploy the web app to?' }); // answer missing required answer
expectError<QuestionBlock>({
  type: 'question',
  questions: [
    {
      question: 'Which environment should I deploy the web app to?',
      header: 'Environment',
      options: [{ label: 'Staging' }, { label: 'Production' }],
    },
  ],
  fallback: [{ type: 'divider' }],
}); // fallback that isn't section blocks
// -- happy path
expectAssignable<QuestionBlock>({
  type: 'question',
  block_id: 'deploy_questions',
  questions: [
    {
      question: 'Which environment should I deploy the web app to?',
      header: 'Environment',
      options: [
        {
          label: 'Staging',
          description: 'Deploy to staging for the QA team to review.',
          preview: 'slack deploy --env staging',
        },
        {
          label: 'Production',
          description: 'Deploy to production for all customers.',
          preview: 'slack deploy --env production',
        },
      ],
    },
    {
      question: 'Which checks should I run before deploying?',
      header: 'Checks',
      multi_select: true,
      options: [
        { label: 'Unit tests', description: 'Run the unit test suite.' },
        { label: 'Smoke tests', description: 'Run the smoke tests against the deployed app.' },
        { label: 'Accessibility audit', description: 'Check the changed pages for accessibility issues.' },
      ],
    },
  ],
});
// A question block read back after a user submits
expectAssignable<QuestionBlock>({
  type: 'question',
  block_id: 'deploy_questions',
  questions: [
    {
      question: 'Which checks should I run before deploying?',
      header: 'Checks',
      multi_select: true,
      options: [{ label: 'Unit tests' }, { label: 'Smoke tests' }],
    },
  ],
  submitted: true,
  answers: [
    {
      question: 'Which checks should I run before deploying?',
      answer: 'Unit tests, Other: Lint',
      header: 'Checks',
      selected_options: ['Unit tests'],
      other_text: 'Lint',
    },
  ],
  answered_by: 'U0123456789',
  fallback: [{ type: 'section', text: { type: 'mrkdwn', text: '*Checks*\nUnit tests, Other: Lint' } }],
});
expectAssignable<KnownBlock>({
  type: 'question',
  questions: [
    {
      question: 'Which environment should I deploy the web app to?',
      header: 'Environment',
      options: [{ label: 'Staging' }, { label: 'Production' }],
    },
  ],
});

// TableBlock
// -- sad path
expectError<TableBlock>({}); // missing type and rows
expectError<TableBlock>({ type: 'table' }); // missing required rows
expectError<TableBlock>({
  type: 'table',
  rows: [
    [{ type: 'raw_text', text: 'Action' }],
    [
      {
        type: 'action_cell',
        element: {
          type: 'button',
          text: { type: 'plain_text', text: 'Mark done' },
          action_id: 'mark_done',
          value: 'task_123',
        },
        fallback: { type: 'raw_text', text: 'Open' },
      },
    ],
  ],
}); // action_cell is only allowed in data_table
// -- happy path
// Table cells can be rich_text, raw_text, or raw_number; column_settings describe column behavior.
expectAssignable<TableBlock>({
  type: 'table',
  column_settings: [{ is_wrapped: true }, { align: 'right' }],
  rows: [
    [
      { type: 'raw_text', text: 'Item' },
      { type: 'raw_text', text: 'Count' },
    ],
    [
      { type: 'raw_text', text: 'Widgets' },
      { type: 'raw_number', value: 42, text: '42' },
    ],
    [
      { type: 'rich_text', elements: [{ type: 'rich_text_section', elements: [{ type: 'text', text: 'Gadgets' }] }] },
      { type: 'raw_number', value: 7, text: '7' },
    ],
  ],
});
expectAssignable<KnownBlock>({
  type: 'table',
  rows: [[{ type: 'raw_number', value: 1, text: '1' }]],
});

// TaskCardBlock
// -- sad path
expectError<TaskCardBlock>({
  type: 'task_card',
  task_id: 'task_1',
  title: 'Fetching weather data',
  status: 'in_progress',
  icon: { type: 'icon', name: 'sunny' }, // unknown icon name
});
// -- happy path
expectAssignable<TaskCardBlock>({
  type: 'task_card',
  task_id: 'task_1',
  title: 'Fetching weather data',
  status: 'in_progress',
  icon: { type: 'icon', name: 'globe' },
  output: {
    type: 'rich_text',
    elements: [
      {
        type: 'rich_text_section',
        elements: [{ type: 'text', text: 'Found weather data for Chicago from 2 sources' }],
      },
    ],
  },
  sources: [
    { type: 'url', url: 'https://weather.com/', text: 'weather.com' },
    { type: 'url', url: 'https://www.accuweather.com/', text: 'accuweather.com' },
  ],
});
