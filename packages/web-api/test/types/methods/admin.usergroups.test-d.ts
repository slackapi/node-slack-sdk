import { expectAssignable, expectError, expectType } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// admin.usergroups.addChannels
// -- sad path
expectError(web.admin.usergroups.addChannels()); // lacking argument
expectError(web.admin.usergroups.addChannels({})); // lacking argument
expectError(
  web.admin.usergroups.addChannels({
    channel_ids: 'C1234', // missing usergroup_id
  }),
);
expectError(
  web.admin.usergroups.addChannels({
    usergroup_id: 'S1234', // missing channel_ids
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.addChannels>>([
  {
    channel_ids: 'C1234', // can accept a string
    usergroup_id: 'S1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.usergroups.addChannels>>([
  {
    channel_ids: ['C1234', 'C2345'], // can accept an array
    usergroup_id: 'S1234',
  },
]);

// admin.usergroups.addTeams
// -- sad path
expectError(web.admin.usergroups.addTeams()); // lacking argument
expectError(web.admin.usergroups.addTeams({})); // lacking argument
expectError(
  web.admin.usergroups.addTeams({
    team_ids: 'T1234', // missing usergroup_id
  }),
);
expectError(
  web.admin.usergroups.addTeams({
    usergroup_id: 'S1234', // missing team_ids
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.addTeams>>([
  {
    team_ids: 'T1234', // can accept a string
    usergroup_id: 'S1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.usergroups.addTeams>>([
  {
    team_ids: ['T1234', 'T2345'], // can accept an array
    usergroup_id: 'S1234',
  },
]);

// admin.usergroups.addUsers
// -- sad path
expectError(web.admin.usergroups.addUsers()); // lacking argument
expectError(web.admin.usergroups.addUsers({})); // empty argument
expectError(
  web.admin.usergroups.addUsers({
    users: 'U1111AAA111', // missing id
  }),
);
expectError(
  web.admin.usergroups.addUsers({
    id: 'S0123ABC456', // missing users
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.addUsers>>([
  {
    id: 'S0123ABC456',
    users: 'U1111AAA111,U222BBB222', // can accept a string
  },
]);
expectAssignable<Parameters<typeof web.admin.usergroups.addUsers>>([
  {
    id: 'S0123ABC456',
    users: ['U1111AAA111', 'U222BBB222'], // can accept an array
  },
]);
web.admin.usergroups.addUsers({ id: 'S0123ABC456', users: ['U1111AAA111'] }).then((response) => {
  expectType<string | undefined>(response.invalid_users?.[0]?.user_id);
});

// admin.usergroups.create
// -- sad path
expectError(web.admin.usergroups.create()); // lacking argument
expectError(web.admin.usergroups.create({})); // empty argument
expectError(
  web.admin.usergroups.create({
    handle: 'marketing-team', // missing name
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.create>>([
  {
    name: 'Marketing Team',
  },
]);
expectAssignable<Parameters<typeof web.admin.usergroups.create>>([
  {
    name: 'Marketing Team',
    handle: 'marketing-team',
    purpose: 'Marketing gurus, PR experts and product advocates.',
    is_visible: true,
  },
]);
web.admin.usergroups.create({ name: 'Marketing Team' }).then((response) => {
  expectType<string | undefined>(response.subteam?.id);
});

// admin.usergroups.fetch
// -- sad path
expectError(web.admin.usergroups.fetch()); // lacking argument
expectError(web.admin.usergroups.fetch({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.fetch>>([
  {
    id: 'S0604QSJC',
  },
]);
web.admin.usergroups.fetch({ id: 'S0604QSJC' }).then((response) => {
  expectType<string[] | undefined>(response.subteam?.teams);
});

// admin.usergroups.listChannels
// -- sad path
expectError(web.admin.usergroups.listChannels()); // lacking argument
expectError(web.admin.usergroups.listChannels({})); // lacking argument
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.listChannels>>([
  {
    usergroup_id: 'S1234',
  },
]);

// admin.usergroups.removeChannels
// -- sad path
expectError(web.admin.usergroups.removeChannels()); // lacking argument
expectError(web.admin.usergroups.removeChannels({})); // lacking argument
expectError(
  web.admin.usergroups.removeChannels({
    channel_ids: 'C1234', // missing usergroup_id
  }),
);
expectError(
  web.admin.usergroups.removeChannels({
    usergroup_id: 'S1234', // missing channel_ids
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.removeChannels>>([
  {
    channel_ids: 'C1234', // can accept a string
    usergroup_id: 'S1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.usergroups.removeChannels>>([
  {
    channel_ids: ['C1234', 'C2345'], // can accept an array
    usergroup_id: 'S1234',
  },
]);

// admin.usergroups.removeTeams
// -- sad path
expectError(web.admin.usergroups.removeTeams()); // lacking argument
expectError(web.admin.usergroups.removeTeams({})); // empty argument
expectError(
  web.admin.usergroups.removeTeams({
    team_ids: 'T12345678', // missing usergroup_id
  }),
);
expectError(
  web.admin.usergroups.removeTeams({
    usergroup_id: 'S12345678', // missing team_ids
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.removeTeams>>([
  {
    team_ids: 'T12345678,T98765432', // can accept a string
    usergroup_id: 'S12345678',
  },
]);
expectAssignable<Parameters<typeof web.admin.usergroups.removeTeams>>([
  {
    team_ids: ['T12345678', 'T98765432'], // can accept an array
    usergroup_id: 'S12345678',
  },
]);

// admin.usergroups.removeUsers
// -- sad path
expectError(web.admin.usergroups.removeUsers()); // lacking argument
expectError(web.admin.usergroups.removeUsers({})); // empty argument
expectError(
  web.admin.usergroups.removeUsers({
    users: 'U060R4BJ4', // missing id
  }),
);
expectError(
  web.admin.usergroups.removeUsers({
    id: 'S0604QSJC', // missing users
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.removeUsers>>([
  {
    id: 'S0604QSJC',
    users: 'U060R4BJ4,U060RNRCZ', // can accept a string
  },
]);
expectAssignable<Parameters<typeof web.admin.usergroups.removeUsers>>([
  {
    id: 'S0604QSJC',
    users: ['U060R4BJ4', 'U060RNRCZ'], // can accept an array
  },
]);

// admin.usergroups.update
// -- sad path
expectError(web.admin.usergroups.update()); // lacking argument
expectError(web.admin.usergroups.update({})); // empty argument
expectError(
  web.admin.usergroups.update({
    name: 'Marketing Team', // missing id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.update>>([
  {
    id: 'S0604QSJC',
  },
]);
expectAssignable<Parameters<typeof web.admin.usergroups.update>>([
  {
    id: 'S0604QSJC',
    name: 'Marketing Team',
    handle: 'marketing-team',
    description: 'Marketing gurus, PR experts and product advocates.',
    is_visible: true,
  },
]);
web.admin.usergroups.update({ id: 'S0604QSJC', name: 'Marketing Team' }).then((response) => {
  expectType<string | undefined>(response.subteam?.name);
});

// admin.usergroups.uploadUsers
// -- sad path
expectError(web.admin.usergroups.uploadUsers()); // lacking argument
expectError(web.admin.usergroups.uploadUsers({})); // empty argument
expectError(
  web.admin.usergroups.uploadUsers({
    file: Buffer.from('U0G9QF9C6,user@example.com'), // missing id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.usergroups.uploadUsers>>([
  {
    id: 'S0604QSJC',
    file: Buffer.from('U0G9QF9C6,user@example.com'),
  },
]);
web.admin.usergroups
  .uploadUsers({ id: 'S0604QSJC', file: Buffer.from('U0G9QF9C6,user@example.com') })
  .then((response) => {
    expectType<number | undefined>(response.successful_user_count);
  });
