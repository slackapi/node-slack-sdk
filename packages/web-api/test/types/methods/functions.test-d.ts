import { expectAssignable, expectError, expectType } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// functions.completeError
// -- sad path
expectError(web.functions.completeError()); // lacking argument
expectError(web.functions.completeError({})); // empty argument
expectError(
  web.functions.completeError({
    function_execution_id: 'Fx1234', // missing error
  }),
);
expectError(
  web.functions.completeError({
    error: 'boomsies', // missing function_execution_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.functions.completeError>>([
  {
    function_execution_id: 'Fx1234',
    error: 'oh noes',
  },
]);

// functions.completeSuccess
// -- sad path
expectError(web.functions.completeSuccess()); // lacking argument
expectError(web.functions.completeSuccess({})); // empty argument
expectError(
  web.functions.completeSuccess({
    function_execution_id: 'Fx1234', // missing output
  }),
);
expectError(
  web.functions.completeSuccess({
    outputs: {}, // missing function_execution_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.functions.completeSuccess>>([
  {
    function_execution_id: 'Fx1234',
    outputs: {},
  },
]);

// functions.distributions.permissions.add
// -- sad path
expectError(web.functions.distributions.permissions.add()); // lacking argument
expectError(web.functions.distributions.permissions.add({})); // empty argument
expectError(
  web.functions.distributions.permissions.add({
    user_ids: ['U1234'], // missing function_id or function_callback_id
  }),
);
expectError(
  web.functions.distributions.permissions.add({
    function_callback_id: 'my_function', // missing function_app_id
    user_ids: ['U1234'],
  }),
);
expectError(
  web.functions.distributions.permissions.add({
    function_app_id: 'A12345', // missing function_callback_id
    user_ids: ['U1234'],
  }),
);
expectError(
  web.functions.distributions.permissions.add({
    function_id: 'Fn12345',
    function_callback_id: 'my_function', // function_id and function_callback_id are mutually exclusive
    function_app_id: 'A12345',
    user_ids: ['U1234'],
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.functions.distributions.permissions.add>>([
  {
    function_id: 'Fn12345',
    user_ids: ['U1234', 'U2345', 'U3456'],
  },
]);
expectAssignable<Parameters<typeof web.functions.distributions.permissions.add>>([
  {
    function_callback_id: 'my_function',
    function_app_id: 'A12345',
    user_ids: ['U1234', 'U2345', 'U3456'],
  },
]);
web.functions.distributions.permissions.add({ function_id: 'Fn12345', user_ids: ['U1234'] }).then((response) => {
  expectType<string | undefined>(response.users?.[0]?.user_id);
});

// functions.distributions.permissions.list
// -- sad path
expectError(web.functions.distributions.permissions.list()); // lacking argument
expectError(web.functions.distributions.permissions.list({})); // empty argument
expectError(
  web.functions.distributions.permissions.list({
    function_callback_id: 'my_function', // missing function_app_id
  }),
);
expectError(
  web.functions.distributions.permissions.list({
    function_app_id: 'A12345', // missing function_callback_id
  }),
);
expectError(
  web.functions.distributions.permissions.list({
    function_id: 'Fn12345',
    function_callback_id: 'my_function', // function_id and function_callback_id are mutually exclusive
    function_app_id: 'A12345',
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.functions.distributions.permissions.list>>([
  {
    function_id: 'Fn12345',
  },
]);
expectAssignable<Parameters<typeof web.functions.distributions.permissions.list>>([
  {
    function_callback_id: 'my_function',
    function_app_id: 'A12345',
  },
]);
web.functions.distributions.permissions.list({ function_id: 'Fn12345' }).then((response) => {
  expectType<string | undefined>(response.permission_type);
  expectType<string | undefined>(response.users?.[0]?.user_id);
});

// functions.distributions.permissions.remove
// -- sad path
expectError(web.functions.distributions.permissions.remove()); // lacking argument
expectError(web.functions.distributions.permissions.remove({})); // empty argument
expectError(
  web.functions.distributions.permissions.remove({
    user_ids: ['U1234'], // missing function_id or function_callback_id
  }),
);
expectError(
  web.functions.distributions.permissions.remove({
    function_callback_id: 'my_function', // missing function_app_id
    user_ids: ['U1234'],
  }),
);
expectError(
  web.functions.distributions.permissions.remove({
    function_app_id: 'A12345', // missing function_callback_id
    user_ids: ['U1234'],
  }),
);
expectError(
  web.functions.distributions.permissions.remove({
    function_id: 'Fn12345',
    function_callback_id: 'my_function', // function_id and function_callback_id are mutually exclusive
    function_app_id: 'A12345',
    user_ids: ['U1234'],
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.functions.distributions.permissions.remove>>([
  {
    function_id: 'Fn12345',
    user_ids: ['U1234', 'U2345', 'U3456'],
  },
]);
expectAssignable<Parameters<typeof web.functions.distributions.permissions.remove>>([
  {
    function_callback_id: 'my_function',
    function_app_id: 'A12345',
    user_ids: ['U1234', 'U2345', 'U3456'],
  },
]);
web.functions.distributions.permissions.remove({ function_id: 'Fn12345', user_ids: ['U1234'] }).then((response) => {
  expectType<string | undefined>(response.users?.[0]?.user_id);
});

// functions.distributions.permissions.set
// -- sad path
expectError(web.functions.distributions.permissions.set()); // lacking argument
expectError(web.functions.distributions.permissions.set({})); // empty argument
expectError(
  web.functions.distributions.permissions.set({
    function_id: 'Fn12345', // missing permission_type
  }),
);
expectError(
  web.functions.distributions.permissions.set({
    function_id: 'Fn12345',
    permission_type: 'no_one', // unknown permission_type
  }),
);
expectError(
  web.functions.distributions.permissions.set({
    function_id: 'Fn12345',
    permission_type: 'everyone',
    user_ids: ['U1234'], // user_ids need named_entities
  }),
);
expectError(
  web.functions.distributions.permissions.set({
    function_id: 'Fn12345',
    permission_type: 'app_collaborators',
    team_ids: ['T00000001'], // team_ids need named_entities
  }),
);
expectError(
  web.functions.distributions.permissions.set({
    function_callback_id: 'my_function', // missing function_app_id
    permission_type: 'everyone',
  }),
);
expectError(
  web.functions.distributions.permissions.set({
    function_id: 'Fn12345',
    function_callback_id: 'my_function', // function_id and function_callback_id are mutually exclusive
    function_app_id: 'A12345',
    permission_type: 'everyone',
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.functions.distributions.permissions.set>>([
  {
    function_id: 'Fn12345',
    permission_type: 'everyone',
  },
]);
expectAssignable<Parameters<typeof web.functions.distributions.permissions.set>>([
  {
    function_id: 'Fn12345',
    permission_type: 'app_collaborators',
  },
]);
expectAssignable<Parameters<typeof web.functions.distributions.permissions.set>>([
  {
    function_id: 'Fn12345',
    permission_type: 'system',
  },
]);
expectAssignable<Parameters<typeof web.functions.distributions.permissions.set>>([
  {
    function_callback_id: 'my_function',
    function_app_id: 'A12345',
    permission_type: 'named_entities',
    user_ids: ['U1234', 'U2345', 'U3456'],
    team_ids: ['T00000001', 'T00000002', 'T00000003'],
    org_ids: ['E00000001', 'E00000002', 'E00000003'],
  },
]);
web.functions.distributions.permissions
  .set({ function_id: 'Fn12345', permission_type: 'everyone' })
  .then((response) => {
    expectType<string | undefined>(response.permission_type);
    expectType<string | undefined>(response.users?.[0]?.user_id);
  });

// functions.workflows.steps.list
// -- sad path
expectError(web.functions.workflows.steps.list()); // lacking argument
expectError(web.functions.workflows.steps.list({})); // empty argument
expectError(
  web.functions.workflows.steps.list({
    workflow_id: 'WfABC123', // missing function_id
  }),
);
expectError(web.functions.workflows.steps.list({ function_id: 'Fn010N' })); // missing workflow_id or workflow
expectError(
  web.functions.workflows.steps.list({
    function_id: 'Fn010N',
    workflow: '#/workflows/my_workflow_callback_id', // missing workflow_app_id
  }),
);
expectError(
  web.functions.workflows.steps.list({
    function_id: 'Fn010N',
    workflow_id: 'WfABC123',
    workflow: '#/workflows/my_workflow_callback_id', // workflow_id and workflow are mutually exclusive
    workflow_app_id: 'AABC123',
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.functions.workflows.steps.list>>([
  {
    function_id: 'Fn010N',
    workflow_id: 'WfABC123',
  },
]);
expectAssignable<Parameters<typeof web.functions.workflows.steps.list>>([
  {
    function_id: 'Fn010N',
    workflow: '#/workflows/my_workflow_callback_id',
    workflow_app_id: 'AABC123',
  },
]);
web.functions.workflows.steps.list({ function_id: 'Fn010N', workflow_id: 'WfABC123' }).then((response) => {
  expectType<string | undefined>(response.steps_versions?.[0]?.step_id);
});

// functions.workflows.steps.responses.export
// -- sad path
expectError(web.functions.workflows.steps.responses.export()); // lacking argument
expectError(web.functions.workflows.steps.responses.export({})); // empty argument
expectError(
  web.functions.workflows.steps.responses.export({
    workflow_id: 'WfABC123', // missing step_id
  }),
);
expectError(web.functions.workflows.steps.responses.export({ step_id: '0' })); // missing workflow_id or workflow
expectError(
  web.functions.workflows.steps.responses.export({
    step_id: '0',
    workflow: '#/workflows/my_workflow_callback_id', // missing workflow_app_id
  }),
);
expectError(
  web.functions.workflows.steps.responses.export({
    step_id: '0',
    workflow_id: 'WfABC123',
    workflow: '#/workflows/my_workflow_callback_id', // workflow_id and workflow are mutually exclusive
    workflow_app_id: 'AABC123',
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.functions.workflows.steps.responses.export>>([
  {
    step_id: '0',
    workflow_id: 'WfABC123',
  },
]);
expectAssignable<Parameters<typeof web.functions.workflows.steps.responses.export>>([
  {
    step_id: '0',
    workflow: '#/workflows/my_workflow_callback_id',
    workflow_app_id: 'AABC123',
  },
]);
