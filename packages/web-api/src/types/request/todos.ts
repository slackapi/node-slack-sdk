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

// https://docs.slack.dev/reference/methods/todos.update
export interface TodosUpdateArguments extends TokenOverridable {
  /** @description The to-do to update, as returned in the `id` field of an `todos.list` entry. */
  todo_id: string;
  /**
   * @description New status for the to-do. `snoozed` also requires `date_snoozed_until`. `pending` un-completes a
   * completed to-do and wakes a snoozed one. Omit to leave the status unchanged.
   */
  status?: 'completed' | 'pending' | 'snoozed';
  /**
   * @description New plain-text title, up to 500 characters. Only a manual to-do (`source_type` of `manual`) carries a
   * title of its own; a message- or file-sourced to-do takes its title from the source message or file, so passing
   * `title` for one returns `title_not_editable`. Omit to leave the title unchanged.
   */
  title?: string;
  /**
   * @description New due date as a Unix timestamp in seconds. Pass `0` to clear the due date: the to-do stays a to-do
   * and keeps appearing in `todos.list`, just without a `date_due` (stored as `date_due` equal to `date_created`). Omit
   * to leave the due date unchanged.
   */
  date_due?: number;
  /**
   * @description Unix timestamp in seconds for when a snoozed to-do resurfaces. Required when `status` is `snoozed`. On
   * its own, without a `status`, it re-snoozes an already snoozed to-do to a new time. Ignored when `status` is
   * `pending` (which wakes the to-do) or `completed`.
   */
  date_snoozed_until?: number;
}
