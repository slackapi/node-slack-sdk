import { expectAssignable, expectError, expectType } from 'tsd';

import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// workflows.featured.add
// -- sad path
expectError(web.workflows.featured.add()); // lacking argument
expectError(web.workflows.featured.add({})); // empty argument
expectError(
  web.workflows.featured.add({
    channel_id: 'C1234', // missing trigger_ids
  }),
);
expectError(
  web.workflows.featured.add({
    trigger_ids: [], // missing channel_id
  }),
);
expectError(
  web.workflows.featured.add({
    channel_id: 'C1234',
    trigger_ids: 'Ft1234', // not an array
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.workflows.featured.add>>([
  {
    channel_id: 'C1234',
    trigger_ids: [],
  },
]);
expectAssignable<Parameters<typeof web.workflows.featured.add>>([
  {
    channel_id: 'C1234',
    trigger_ids: ['Ft1234', 'Ft0001'],
  },
]);

// workflows.featured.list
// -- sad path
expectError(web.workflows.featured.list()); // lacking argument
expectError(web.workflows.featured.list({})); // empty argument
expectError(
  web.workflows.featured.list({
    channel_ids: 'C1234', // not an array
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.workflows.featured.list>>([
  {
    channel_ids: [],
  },
]);
expectAssignable<Parameters<typeof web.workflows.featured.list>>([
  {
    channel_ids: ['C1234', 'C0001'],
  },
]);

// workflows.featured.remove
// -- sad path
expectError(web.workflows.featured.remove()); // lacking argument
expectError(web.workflows.featured.remove({})); // empty argument
expectError(
  web.workflows.featured.remove({
    channel_id: 'C1234', // missing trigger_ids
  }),
);
expectError(
  web.workflows.featured.remove({
    trigger_ids: [], // missing channel_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.workflows.featured.remove>>([
  {
    channel_id: 'C1234',
    trigger_ids: [],
  },
]);
expectAssignable<Parameters<typeof web.workflows.featured.remove>>([
  {
    channel_id: 'C1234',
    trigger_ids: ['Ft1234', 'Ft0001'],
  },
]);

// workflows.featured.set
// -- sad path
expectError(web.workflows.featured.set()); // lacking argument
expectError(web.workflows.featured.set({})); // empty argument
expectError(
  web.workflows.featured.set({
    channel_id: 'C1234', // missing trigger_ids
  }),
);
expectError(
  web.workflows.featured.set({
    trigger_ids: [], // missing channel_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.workflows.featured.set>>([
  {
    channel_id: 'C1234',
    trigger_ids: [],
  },
]);
expectAssignable<Parameters<typeof web.workflows.featured.set>>([
  {
    channel_id: 'C1234',
    trigger_ids: ['Ft1234', 'Ft0001'],
  },
]);

// workflows.triggers.permissions.add
// -- sad path
expectError(web.workflows.triggers.permissions.add());
expectError(web.workflows.triggers.permissions.add({}));
expectError(
  web.workflows.triggers.permissions.add({
    user_ids: ['U12345'],
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.add>>([
  {
    trigger_id: 'Ft12345',
  },
]);
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.add>>([
  {
    trigger_id: 'Ft12345',
    user_ids: ['U12345', 'U67890'],
    channel_ids: ['C12345'],
    team_ids: ['T12345'],
    org_ids: ['E12345'],
  },
]);
web.workflows.triggers.permissions.add({ trigger_id: 'Ft12345', user_ids: ['U12345'] }).then((response) => {
  expectType<string | undefined>(response.permission_type);
  expectType<string[] | undefined>(response.user_ids);
});

// workflows.triggers.permissions.list
// -- sad path
expectError(web.workflows.triggers.permissions.list());
expectError(web.workflows.triggers.permissions.list({}));
// -- happy path
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.list>>([
  {
    trigger_id: 'Ft12345',
  },
]);
web.workflows.triggers.permissions.list({ trigger_id: 'Ft12345' }).then((response) => {
  expectType<string | undefined>(response.permission_type);
  expectType<string[] | undefined>(response.user_ids);
});

// workflows.triggers.permissions.remove
// -- sad path
expectError(web.workflows.triggers.permissions.remove());
expectError(web.workflows.triggers.permissions.remove({}));
expectError(
  web.workflows.triggers.permissions.remove({
    user_ids: ['U12345'],
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.remove>>([
  {
    trigger_id: 'Ft12345',
  },
]);
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.remove>>([
  {
    trigger_id: 'Ft12345',
    user_ids: ['U12345', 'U67890'],
    channel_ids: ['C12345'],
    team_ids: ['T12345'],
    org_ids: ['E12345'],
  },
]);
web.workflows.triggers.permissions.remove({ trigger_id: 'Ft12345', user_ids: ['U12345'] }).then((response) => {
  expectType<string | undefined>(response.permission_type);
  expectType<string[] | undefined>(response.user_ids);
  expectType<string[] | undefined>(response.channel_ids);
  expectType<string[] | undefined>(response.team_ids);
  expectType<string[] | undefined>(response.org_ids);
});

// workflows.triggers.permissions.set
// -- sad path
expectError(web.workflows.triggers.permissions.set());
expectError(web.workflows.triggers.permissions.set({}));
expectError(
  web.workflows.triggers.permissions.set({
    trigger_id: 'Ft12345',
  }),
);
expectError(
  web.workflows.triggers.permissions.set({
    permission_type: 'everyone',
  }),
);
expectError(
  web.workflows.triggers.permissions.set({
    trigger_id: 'Ft12345',
    permission_type: 'anyone',
  }),
);
expectError(
  web.workflows.triggers.permissions.set({
    trigger_id: 'Ft12345',
    permission_type: 'named_entities',
  }),
);
expectError(
  web.workflows.triggers.permissions.set({
    trigger_id: 'Ft12345',
    permission_type: 'named_entities',
    user_ids: [],
  }),
);
expectError(
  web.workflows.triggers.permissions.set({
    trigger_id: 'Ft12345',
    permission_type: 'app_collaborators',
    user_ids: ['U12345'],
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.set>>([
  {
    trigger_id: 'Ft12345',
    permission_type: 'everyone',
  },
]);
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.set>>([
  {
    trigger_id: 'Ft12345',
    permission_type: 'app_collaborators',
  },
]);
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.set>>([
  {
    trigger_id: 'Ft12345',
    permission_type: 'named_entities',
    channel_ids: ['C12345'],
  },
]);
expectAssignable<Parameters<typeof web.workflows.triggers.permissions.set>>([
  {
    trigger_id: 'Ft12345',
    permission_type: 'named_entities',
    user_ids: ['U12345', 'U67890'],
    channel_ids: ['C12345'],
    team_ids: ['T12345'],
    org_ids: ['E12345'],
  },
]);
web.workflows.triggers.permissions
  .set({ trigger_id: 'Ft12345', permission_type: 'named_entities', user_ids: ['U12345'] })
  .then((response) => {
    expectType<string | undefined>(response.permission_type);
    expectType<string[] | undefined>(response.user_ids);
    expectType<string[] | undefined>(response.channel_ids);
    expectType<string[] | undefined>(response.team_ids);
    expectType<string[] | undefined>(response.org_ids);
  });
