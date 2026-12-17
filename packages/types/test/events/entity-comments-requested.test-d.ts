import { expectAssignable, expectError, expectType } from 'tsd';
import type { EntityCommentsRequestedEvent, SlackEvent } from '../../src/index';

const entityCommentsRequested: EntityCommentsRequestedEvent = {
  type: 'entity_comments_requested',
  user: 'U0123456',
  external_ref: {
    id: '123',
    type: 'my-type',
  },
  entity_url: 'https://example.com/document/123',
  link: {
    url: 'https://example.com/document/123',
    domain: 'example.com',
  },
  cursor: 'your_app_sourced_pagination_cursor',
  limit: 100,
  thread_root_id: 'comment-unique-id-001',
  event_ts: '123456789.1234566',
  trigger_id: '1234567890123.1234567890123.abcdef01234567890abcdef012345689',
};
expectAssignable<SlackEvent>(entityCommentsRequested);

// top-level comments are requested without a thread_root_id, and the first page without a cursor
expectAssignable<EntityCommentsRequestedEvent>({
  type: 'entity_comments_requested',
  user: 'U0123456',
  external_ref: {
    id: '123',
  },
  entity_url: 'https://example.com/document/123',
  link: {
    url: 'https://example.com/document/123',
    domain: 'example.com',
  },
  limit: 100,
  event_ts: '123456789.1234566',
  trigger_id: '1234567890123.1234567890123.abcdef01234567890abcdef012345689',
});

expectError<EntityCommentsRequestedEvent>({
  type: 'entity_comments_requested',
  user: 'U0123456',
  entity_url: 'https://example.com/document/123',
  link: {
    url: 'https://example.com/document/123',
    domain: 'example.com',
  },
  limit: 100,
  event_ts: '123456789.1234566',
});

declare const event: EntityCommentsRequestedEvent;
expectType<string>(event.user);
expectType<{ id: string; type?: string }>(event.external_ref);
expectType<string>(event.entity_url);
expectType<{ url: string; domain: string }>(event.link);
expectType<string | undefined>(event.cursor);
expectType<number>(event.limit);
expectType<string | undefined>(event.thread_root_id);
expectType<string>(event.event_ts);
expectType<string>(event.trigger_id);
