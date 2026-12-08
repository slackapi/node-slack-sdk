import { expectAssignable, expectError } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// todos.create
// -- sad path
expectError(web.todos.create()); // lacking argument
expectError(web.todos.create({})); // empty argument
expectError(
  web.todos.create({
    date_due: 1753142400, // missing title
  }),
);
expectError(
  web.todos.create({
    title: 'Review the gizmo launch doc',
    channel_id: 'C0123456789', // missing message_ts
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.todos.create>>([
  {
    title: 'Review the gizmo launch doc',
    date_due: 1753142400,
  },
]);
expectAssignable<Parameters<typeof web.todos.create>>([
  {
    channel_id: 'C0123456789',
    message_ts: '1752969600.000200',
  },
]);

// todos.list
// -- sad path
expectError(
  web.todos.list({
    status: 'archived', // invalid status
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.todos.list>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.todos.list>>([{}]); // empty arg is fine
expectAssignable<Parameters<typeof web.todos.list>>([
  {
    status: 'all',
    sort_by: 'date_created',
    sort_direction: 'desc',
    limit: 50,
    cursor: 'dXNlcjpVMDYxTkZUVDI=',
  },
]);

// todos.update
// -- sad path
expectError(web.todos.update()); // lacking argument
expectError(web.todos.update({})); // empty argument
expectError(
  web.todos.update({
    status: 'completed', // missing todo_id
  }),
);
expectError(
  web.todos.update({
    todo_id: 'bWVzc2FnZTpDMDEyMzQ1Njc4OToxNzUyODk5OTk5LjAwMDEwMDo',
    status: 'all', // invalid status
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.todos.update>>([
  {
    todo_id: 'bWVzc2FnZTpDMDEyMzQ1Njc4OToxNzUyODk5OTk5LjAwMDEwMDo',
    status: 'snoozed',
    date_snoozed_until: 1753142400,
  },
]);
expectAssignable<Parameters<typeof web.todos.update>>([
  {
    todo_id: 'bWVzc2FnZTpDMDEyMzQ1Njc4OToxNzUyODk5OTk5LjAwMDEwMDo',
    title: 'Review the gizmo launch doc',
    date_due: 0, // clears the due date
  },
]);
