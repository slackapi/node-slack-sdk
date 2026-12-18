import { expectAssignable, expectError } from 'tsd';
import type { EntityDetailsRequestedEvent, SlackEvent } from '../../src/index';

const entityDetailsRequested: EntityDetailsRequestedEvent = {
  type: 'entity_details_requested',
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
  app_unfurl_url: 'https://example.com/document/123?myquery=param',
  event_ts: '123456789.1234566',
  trigger_id: '1234567890123.1234567890123.abcdef01234567890abcdef012345689',
  user_locale: 'en-US',
  channel: 'C123ABC456',
  message_ts: '1755035323.759739',
  thread_ts: '1755035323.759739',
};
expectAssignable<SlackEvent>(entityDetailsRequested);

expectError<EntityDetailsRequestedEvent>({
  type: 'entity_details_requested',
  user: 'U0123456',
});
