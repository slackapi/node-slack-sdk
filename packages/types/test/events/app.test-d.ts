import { expectAssignable, expectError, expectType } from 'tsd';
import type { AppContextChangedEvent, AppHomeOpenedEvent, ManagedAppDeletedEvent, SlackEvent } from '../../src/index';

// a channel_id context entity
const channelContextChangedEvent: AppContextChangedEvent = {
  type: 'app_context_changed',
  channel: 'D0123456789',
  user: 'U0123456789',
  context: {
    entities: [
      {
        type: 'slack#/types/channel_id',
        value: 'C0123456789',
        team_id: 'T0123456789',
        enterprise_id: 'E0123456789',
      },
    ],
  },
  event_ts: '1234567890.123456',
};
expectAssignable<SlackEvent>(channelContextChangedEvent);

// canvas_id and list_id entities share the string `value` shape
expectAssignable<AppContextChangedEvent>({
  type: 'app_context_changed',
  channel: 'D0123456789',
  user: 'U0123456789',
  context: {
    entities: [
      { type: 'slack#/types/canvas_id', value: 'F0123456789' },
      { type: 'slack#/types/list_id', value: 'F0123456780' },
    ],
  },
  event_ts: '1234567890.123456',
});

// a message_context entity carries an object `value` with message_ts and channel_id
expectAssignable<AppContextChangedEvent>({
  type: 'app_context_changed',
  channel: 'D0123456789',
  user: 'U0123456789',
  context: {
    entities: [
      {
        type: 'slack#/types/message_context',
        value: { message_ts: '1234567890.123456', channel_id: 'C0123456789' },
        team_id: 'T0123456789',
        enterprise_id: 'E0123456789',
      },
    ],
  },
  event_ts: '1234567890.123456',
});

// `entities` is optional — the context can be empty
expectAssignable<AppContextChangedEvent>({
  type: 'app_context_changed',
  channel: 'D0123456789',
  user: 'U0123456789',
  context: {},
  event_ts: '1234567890.123456',
});

// a message_context entity requires channel_id alongside message_ts
expectError<AppContextChangedEvent>({
  type: 'app_context_changed',
  channel: 'D0123456789',
  user: 'U0123456789',
  context: {
    entities: [{ type: 'slack#/types/message_context', value: { message_ts: '1234567890.123456' } }],
  },
  event_ts: '1234567890.123456',
});

// the `context` on app_home_opened is optional
expectAssignable<AppHomeOpenedEvent>({
  type: 'app_home_opened',
  channel: 'D0123456789',
  user: 'U0123456789',
  tab: 'home',
  event_ts: '1234567890.123456',
});

// app_home_opened carries the same optional `context` alongside the tab being opened
expectAssignable<AppHomeOpenedEvent>({
  type: 'app_home_opened',
  channel: 'D0123456789',
  user: 'U0123456789',
  tab: 'messages',
  context: {
    entities: [{ type: 'slack#/types/channel_id', value: 'C0123456789', team_id: 'T0123456789' }],
  },
  event_ts: '1234567890.123456',
});

const managedAppDeleted: ManagedAppDeletedEvent = {
  type: 'managed_app_deleted',
  app_id: 'A12345678',
  event_ts: '1757550000.000100',
};
expectAssignable<SlackEvent>(managedAppDeleted);

expectError<ManagedAppDeletedEvent>({
  type: 'managed_app_deleted',
  event_ts: '1757550000.000100',
});

declare const managedAppDeletedEvent: ManagedAppDeletedEvent;
expectType<string>(managedAppDeletedEvent.app_id);
expectType<string>(managedAppDeletedEvent.event_ts);
