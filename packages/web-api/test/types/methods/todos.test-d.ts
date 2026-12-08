import { expectAssignable, expectError } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// todos.create
// -- sad path
expectError(web.todos.create()); // lacking argument
expectError(
  web.todos.create({
    title: 'Review the gizmo launch doc',
    date_due: '1753142400', // date_due is a number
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
