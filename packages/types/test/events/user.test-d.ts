import { expectAssignable, expectError, expectType } from 'tsd';
import type {
  SlackEvent,
  UserChangeEvent,
  UserConnectionEvent,
  UserConnectionStatusRequestedEvent,
  UserGuestStatusChangedEvent,
} from '../../src/index';

const connect: UserConnectionEvent = {
  type: 'user_connection',
  subtype: 'connect',
  user: 'U0123456789',
  trigger_id: '1293638028594.1249184885746.0d121a0e01d2e7a795ecc7a62880a406',
  event_ts: '1764264284.841251',
};
expectAssignable<SlackEvent>(connect);

const disconnect: UserConnectionEvent = {
  type: 'user_connection',
  subtype: 'disconnect',
  enterprise_id: 'E0123456789',
  user: 'U0123456789',
  event_ts: '1764264317.061589',
};
expectAssignable<SlackEvent>(disconnect);

expectError<UserConnectionEvent>({
  type: 'user_connection',
  subtype: 'connect',
  user: 'U0123456789',
  event_ts: '1764264284.841251',
});

declare const userConnection: UserConnectionEvent;
if (userConnection.subtype === 'connect') {
  expectType<string>(userConnection.trigger_id);
}

const statusRequested: UserConnectionStatusRequestedEvent = {
  type: 'user_connection_status_requested',
  user: 'U0123456789',
  event_ts: '1764264284.841251',
};
expectAssignable<SlackEvent>(statusRequested);

expectError<UserConnectionStatusRequestedEvent>({
  type: 'user_connection_status_requested',
});

const userGuestStatusChanged: UserGuestStatusChangedEvent = {
  type: 'user_guest_status_changed',
  user: {
    id: 'U1234567',
    team_id: 'T1234567',
    name: 'sandraslacksalot',
    deleted: false,
    color: '4bbe2e',
    real_name: 'Sandra Slacksalot',
    tz: 'America/Los_Angeles',
    tz_label: 'Pacific Daylight Time',
    tz_offset: -25200,
    profile: {
      title: '',
      phone: '',
      skype: '',
      real_name: 'Sandra Slacksalot',
      real_name_normalized: 'Sandra Slacksalot',
      display_name: 'sandraslacksalot',
      display_name_normalized: 'sandraslacksalot',
      fields: {},
      status_text: '',
      status_emoji: '',
      status_emoji_display_info: [],
      status_expiration: 0,
      avatar_hash: 'g12345678910',
      first_name: 'Sandra',
      last_name: 'Slacksalot',
      image_24: 'https://a.slack-edge.com/.../img_24.jpg',
      image_32: 'https://a.slack-edge.com/.../img_32.jpg',
      image_48: 'https://a.slack-edge.com/.../img_48.jpg',
      image_72: 'https://a.slack-edge.com/.../img_72.jpg',
      image_192: 'https://a.slack-edge.com/.../img_192.jpg',
      image_512: 'https://a.slack-edge.com/.../img_512.jpg',
      status_text_canonical: '',
      team: 'T1234567',
    },
    is_admin: false,
    is_owner: false,
    is_primary_owner: false,
    is_restricted: true,
    is_ultra_restricted: false,
    is_bot: false,
    is_app_user: false,
    updated: 1758000000,
    is_email_confirmed: true,
    who_can_share_contact_card: 'EVERYONE',
    locale: 'en-US',
  },
  cache_ts: 1758000000,
  event_ts: '1758000000.000100',
};
expectAssignable<SlackEvent>(userGuestStatusChanged);

expectError<UserGuestStatusChangedEvent>({
  type: 'user_guest_status_changed',
  cache_ts: 1758000000,
  event_ts: '1758000000.000100',
});

declare const userGuestStatusChangedEvent: UserGuestStatusChangedEvent;
expectType<UserChangeEvent['user']>(userGuestStatusChangedEvent.user);
expectType<boolean>(userGuestStatusChangedEvent.user.is_restricted);
expectType<boolean>(userGuestStatusChangedEvent.user.is_ultra_restricted);
expectType<number>(userGuestStatusChangedEvent.cache_ts);
expectType<string>(userGuestStatusChangedEvent.event_ts);
