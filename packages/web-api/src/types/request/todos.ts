import type { OptionalArgument } from '../helpers';

import type { TokenOverridable } from './common';

interface TodoTitle {
  /**
   * @description Plain-text title for the to-do, between 1 and 500 characters. Required for a free-text to-do.
   * Optional for a message-sourced to-do (`channel_id` + `message_ts`), whose title is the source message's preview
   * text; a `title` passed with one is ignored.
   */
  title: string;
}
interface FreeTextTodoArgument extends TodoTitle {
  channel_id?: never;
  message_ts?: never;
}
interface MessageTodoArgument extends Partial<TodoTitle> {
  /**
   * @description Channel of the source message. Provide together with message_ts to create a message-sourced to-do;
   * omit both for a free-text to-do.
   */
  channel_id: string;
  /**
   * @description Timestamp of the source message. Provide together with `channel_id`; passing only one of the two
   * returns `invalid_arguments`.
   */
  message_ts: string;
}

// https://docs.slack.dev/reference/methods/todos.create
export type TodosCreateArguments = TokenOverridable &
  (FreeTextTodoArgument | MessageTodoArgument) & {
    /**
     * @description When the to-do is due, as a Unix timestamp in seconds. Omit to create a to-do with no due date.
     * Timestamps below 2 are reserved internally and are rejected, and so are timestamps above 4294967295 (a timestamp
     * in milliseconds, usually).
     */
    date_due?: number;
  };

// https://docs.slack.dev/reference/methods/todos.list
export type TodosListArguments = OptionalArgument<
  TokenOverridable & {
    /** @description Filter to-dos by status. Defaults to pending. */
    status?: 'all' | 'completed' | 'pending' | 'snoozed';
    /** @description Sort order for to-dos. One of `date_due`, `date_created`. Defaults to date_due. */
    sort_by?: 'date_created' | 'date_due';
    /** @description Sort direction. `asc` or `desc`. Defaults to asc. */
    sort_direction?: 'asc' | 'desc';
    /** @description Number of to-dos per page, between 1 and 50. Defaults to 20. */
    limit?: number;
    /**
     * @description Paginate through collections of data by setting the cursor parameter to a next_cursor attribute
     * returned by a previous request.
     */
    cursor?: string;
  }
>;
