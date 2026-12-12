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
