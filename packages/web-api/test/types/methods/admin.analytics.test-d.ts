import { expectAssignable, expectError, expectType } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// admin.analytics.channels.activity
// -- sad path
expectError(
  web.admin.analytics.channels.activity({
    privacy: 'archived', // invalid privacy
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.channels.activity>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.channels.activity>>([{}]); // empty arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.channels.activity>>([
  {
    date: '2026-09-30',
    team_id: 'T1234567890',
    privacy: 'all',
    channel_ids: 'C0123ABCD,C0456EFGH',
    cursor: 'Y2hhbm5lbHNfYWN0aXZpdHk6QW9JSUtqWTA=',
    limit: 100,
  },
]);
expectAssignable<Parameters<typeof web.admin.analytics.channels.activity>>([
  {
    channel_ids: ['C0123ABCD', 'C0456EFGH'],
  },
]);
web.admin.analytics.channels.activity().then((response) => {
  expectType<number | undefined>(response.channels?.[0]?.message_count);
});

// admin.analytics.channels.metadata
// -- sad path
expectError(
  web.admin.analytics.channels.metadata({
    privacy: 'archived', // invalid privacy
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.channels.metadata>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.channels.metadata>>([{}]); // empty arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.channels.metadata>>([
  {
    team_id: 'T1234567890',
    privacy: 'all',
    query: 'launch',
    cursor: 'Y2hhbm5lbHNfbWV0YWRhdGE6QW9JSUtqWTA=',
    limit: 100,
  },
]);
web.admin.analytics.channels.metadata().then((response) => {
  expectType<string | undefined>(response.channels?.[0]?.name);
});

// admin.analytics.getFile
// -- sad path
expectError(web.admin.analytics.getFile()); // lacking argument
expectError(web.admin.analytics.getFile({})); // empty argument
expectError(
  web.admin.analytics.getFile({
    type: 'member', // missing date
  }),
);
expectError(
  web.admin.analytics.getFile({
    date: '2023-11-01', // missing type
  }),
);
expectError(
  web.admin.analytics.getFile({
    type: 'public_channel', // missing date or metadata_only=true
  }),
);
expectError(
  web.admin.analytics.getFile({
    type: 'public_channel',
    metadata_only: false, // w/ type=public_channel and no date, metadata_only must be true
  }),
);
expectError(
  web.admin.analytics.getFile({
    type: 'public_channel',
    date: '2023-11-01',
    metadata_only: true, // w/ type=public_channel and date specified, metadata_only must be falsy
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.getFile>>([
  {
    type: 'member',
    date: '2023-11-01',
  },
]);
expectAssignable<Parameters<typeof web.admin.analytics.getFile>>([
  {
    type: 'public_channel',
    date: '2023-11-01',
  },
]);
expectAssignable<Parameters<typeof web.admin.analytics.getFile>>([
  {
    type: 'public_channel',
    date: '2023-11-01',
    metadata_only: false,
  },
]);
expectAssignable<Parameters<typeof web.admin.analytics.getFile>>([
  {
    type: 'public_channel',
    metadata_only: true,
  },
]);

// admin.analytics.members.activity
// -- sad path
expectError(
  web.admin.analytics.members.activity({
    member_types: ['not_a_member_type'], // unknown member type
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.members.activity>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.members.activity>>([{}]); // empty arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.members.activity>>([
  {
    member_types: 'regular_members,org_admins',
    user_ids: 'U1234,U5678',
  },
]); // comma-separated strings are fine
expectAssignable<Parameters<typeof web.admin.analytics.members.activity>>([
  {
    date: '2026-09-30',
    team_id: 'T1234',
    member_types: ['regular_members', 'org_admins'],
    user_ids: ['U1234', 'U5678'],
    limit: 100,
    cursor: '5c3e53d5',
  },
]);

// admin.analytics.members.metadata
// -- sad path
expectError(
  web.admin.analytics.members.metadata({
    member_types: ['not_a_member_type'], // unknown member type
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.members.metadata>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.members.metadata>>([{}]); // empty arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.members.metadata>>([
  {
    member_types: 'regular_members,org_admins',
  },
]); // comma-separated strings are fine
expectAssignable<Parameters<typeof web.admin.analytics.members.metadata>>([
  {
    include_deactivated_since: '2026-09-30',
    team_id: 'T1234',
    member_types: ['regular_members', 'single_channel_guests'],
    query: 'alex',
    limit: 100,
    cursor: '5c3e53d5',
  },
]);

// admin.analytics.messages.activity
// -- sad path
expectError(web.admin.analytics.messages.activity()); // lacking argument
expectError(web.admin.analytics.messages.activity({})); // empty argument
expectError(
  web.admin.analytics.messages.activity({
    oldest_ts: '1234567890.123456', // missing channel
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.messages.activity>>([
  {
    channel: 'C123ABC456',
  },
]);
expectAssignable<Parameters<typeof web.admin.analytics.messages.activity>>([
  {
    channel: 'C123ABC456',
    oldest_ts: '1234567890.123456',
    latest_ts: '1234567899.123456',
    cursor: 'cGFnZTo0',
    limit: 50,
  },
]);
web.admin.analytics.messages.activity({ channel: 'C123ABC456' }).then((response) => {
  expectType<number | undefined>(response.message_activities?.[0]?.unique_user_views_count);
});

// admin.analytics.messages.metadata
// -- sad path
expectError(web.admin.analytics.messages.metadata()); // lacking argument
expectError(web.admin.analytics.messages.metadata({})); // empty argument
expectError(
  web.admin.analytics.messages.metadata({
    oldest_ts: '1234567890.123456', // missing channel
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.messages.metadata>>([
  {
    channel: 'C123ABC456',
  },
]);
expectAssignable<Parameters<typeof web.admin.analytics.messages.metadata>>([
  {
    channel: 'C123ABC456',
    oldest_ts: '1234567890.123456',
    latest_ts: '1234567899.123456',
    cursor: 'cGFnZTo0',
  },
]);
web.admin.analytics.messages.metadata({ channel: 'C123ABC456' }).then((response) => {
  expectType<number | undefined>(response.messages?.[0]?.text_character_count);
});

// admin.analytics.slackbot.skills
// -- sad path
expectError(
  web.admin.analytics.slackbot.skills({
    limit: '100', // invalid limit
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.slackbot.skills>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.slackbot.skills>>([{}]); // empty arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.slackbot.skills>>([
  {
    date: '2026-09-13',
    cursor: 'rINXW545qlMoCHsOvVoSbLyn',
    limit: 1000,
  },
]);
web.admin.analytics.slackbot.skills().then((response) => {
  expectType<number | undefined>(response.skill_usage?.[0]?.skills?.[0]?.use_count);
});

// admin.analytics.slackbot.tools
// -- sad path
expectError(
  web.admin.analytics.slackbot.tools({
    limit: '100', // invalid limit
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.analytics.slackbot.tools>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.slackbot.tools>>([{}]); // empty arg is fine
expectAssignable<Parameters<typeof web.admin.analytics.slackbot.tools>>([
  {
    date: '2026-09-13',
    cursor: 'rINXW545qlMoCHsOvVoSbLyn',
    limit: 1000,
  },
]);
web.admin.analytics.slackbot.tools().then((response) => {
  expectType<number | undefined>(response.tool_usage?.[0]?.tools?.[0]?.use_count);
});
