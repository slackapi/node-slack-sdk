import { expectAssignable, expectError, expectType } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// admin.workflows.collaborators.add
// -- sad path
expectError(web.admin.workflows.collaborators.add()); // lacking argument
expectError(web.admin.workflows.collaborators.add({})); // empty argument
expectError(
  web.admin.workflows.collaborators.add({
    collaborator_ids: ['U1234'], // missing workflow_ids
  }),
);
expectError(
  web.admin.workflows.collaborators.add({
    workflow_ids: ['Wf1234'], // missing user_ids
  }),
);
expectError(
  web.admin.workflows.collaborators.add({
    collaborator_ids: ['U1234'],
    workflow_ids: [], // must provide at least 1 id
  }),
);
expectError(
  web.admin.workflows.collaborators.add({
    workflow_ids: ['Wf1234'],
    collaborator_ids: [], // must provide at least 1 id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.workflows.collaborators.add>>([
  {
    collaborator_ids: ['U1234'],
    workflow_ids: ['Wf1234'],
  },
]);

// admin.workflows.collaborators.remove
// -- sad path
expectError(web.admin.workflows.collaborators.remove()); // lacking argument
expectError(web.admin.workflows.collaborators.remove({})); // empty argument
expectError(
  web.admin.workflows.collaborators.remove({
    collaborator_ids: ['U1234'], // missing workflow_ids
  }),
);
expectError(
  web.admin.workflows.collaborators.remove({
    workflow_ids: ['Wf1234'], // missing user_ids
  }),
);
expectError(
  web.admin.workflows.collaborators.remove({
    collaborator_ids: ['U1234'],
    workflow_ids: [], // must provide at least 1 id
  }),
);
expectError(
  web.admin.workflows.collaborators.remove({
    workflow_ids: ['Wf1234'],
    collaborator_ids: [], // must provide at least 1 id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.workflows.collaborators.remove>>([
  {
    collaborator_ids: ['U1234'],
    workflow_ids: ['Wf1234'],
  },
]);

// admin.workflows.permissions.lookup
// -- sad path
expectError(web.admin.workflows.permissions.lookup()); // lacking argument
expectError(web.admin.workflows.permissions.lookup({})); // empty argument
expectError(
  web.admin.workflows.permissions.lookup({
    workflow_ids: [], // must provide at least 1 id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.workflows.permissions.lookup>>([
  {
    workflow_ids: ['Wf1234'],
  },
]);

// admin.workflows.search
// -- sad path
expectError(
  web.admin.workflows.search({
    collaborator_ids: [], // must provide at least 1 ID
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.workflows.search>>([{}]); // all optional args OK
expectAssignable<Parameters<typeof web.admin.workflows.search>>([]); // no arg is fine

// admin.workflows.triggers.types.permissions.lookup
// -- sad path
expectError(web.admin.workflows.triggers.types.permissions.lookup()); // lacking argument
expectError(web.admin.workflows.triggers.types.permissions.lookup({})); // empty argument
expectError(
  web.admin.workflows.triggers.types.permissions.lookup({
    trigger_type_ids: [], // must have at least one
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.workflows.triggers.types.permissions.lookup>>([
  {
    trigger_type_ids: ['FTT01', 'FTT02', 'FTT03'],
  },
]);
web.admin.workflows.triggers.types.permissions.lookup({ trigger_type_ids: ['FTT01'] }).then((response) => {
  expectType<string | undefined>(response.permissions?.FTT01?.permission);
  expectType<number | undefined>(response.metadata?.FTT01?.workflows_using);
});

// admin.workflows.triggers.types.permissions.set
// -- sad path
expectError(web.admin.workflows.triggers.types.permissions.set()); // lacking argument
expectError(web.admin.workflows.triggers.types.permissions.set({})); // empty argument
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    visibility: 'everyone', // missing id
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    visibility: 'someone', // invalid visibility
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    permissions: [
      {
        type: 'channel_access', // invalid permission type
        visibility: 'everyone',
      },
    ],
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01', // missing visibility or permissions
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    visibility: 'everyone', // cannot use both visibility and permissions
    permissions: [
      {
        type: 'trigger_type',
        visibility: 'everyone',
      },
    ],
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    visibility: 'named_entities', // missing user_ids, team_ids or org_ids
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    visibility: 'named_entities',
    user_ids: [], // must have at least one
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    visibility: 'everyone',
    user_ids: ['U00000001'], // only for named_entities visibility
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    permissions: [
      {
        type: 'trigger_type',
        visibility: 'named_entities', // missing user_ids, team_ids or org_ids
      },
    ],
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    permissions: [
      {
        type: 'trigger_type',
        visibility: 'everyone',
        user_ids: ['U00000001'], // only for named_entities visibility
      },
    ],
  }),
);
expectError(
  web.admin.workflows.triggers.types.permissions.set({
    id: 'FTT01',
    permissions: [], // must have at least one
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.workflows.triggers.types.permissions.set>>([
  {
    id: 'FTT01',
    visibility: 'everyone',
  },
]);
expectAssignable<Parameters<typeof web.admin.workflows.triggers.types.permissions.set>>([
  {
    id: 'FTT01',
    visibility: 'no_one',
  },
]);
expectAssignable<Parameters<typeof web.admin.workflows.triggers.types.permissions.set>>([
  {
    id: 'FTT01',
    visibility: 'named_entities',
    user_ids: ['U00000001', 'U00000002'],
    team_ids: ['T00000001'],
  },
]);
expectAssignable<Parameters<typeof web.admin.workflows.triggers.types.permissions.set>>([
  {
    id: 'FTT01',
    visibility: 'named_entities',
    org_ids: ['E00000001'],
  },
]);
expectAssignable<Parameters<typeof web.admin.workflows.triggers.types.permissions.set>>([
  {
    id: 'FTT01',
    permissions: [
      {
        type: 'trigger_type',
        visibility: 'named_entities',
        user_ids: ['U00000001', 'U00000002'],
      },
      {
        type: 'private_channel_access',
        visibility: 'named_entities',
        team_ids: ['T00000001'],
      },
      {
        type: 'private_channel_message_access',
        visibility: 'no_one',
      },
    ],
  },
]);
expectAssignable<Parameters<typeof web.admin.workflows.triggers.types.permissions.set>>([
  {
    id: 'FTT01',
    permissions: {
      permissions: {
        trigger_type: {
          visibility: 'everyone',
        },
      },
    },
  },
]);

// admin.workflows.unpublish
// -- sad path
expectError(web.admin.workflows.unpublish()); // lacking argument
expectError(
  web.admin.workflows.unpublish({
    workflow_ids: [], // must provide at least 1 ID
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.workflows.unpublish>>([
  {
    workflow_ids: ['Wf1234'],
  },
]);
