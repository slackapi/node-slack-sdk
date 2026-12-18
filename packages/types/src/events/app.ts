import type { Block, KnownBlock } from '../block-kit/blocks';
import type { BotProfile } from '../common/bot-profile';
import type { MessageAttachment } from '../message-attachments';
import type { View } from '../views';

export interface AppRequestedEvent {
  type: 'app_requested';
  app_request: {
    id: string;
    app: {
      id: string;
      name: string;
      description: string;
      help_url: string;
      privacy_policy_url: string;
      app_homepage_url: string;
      app_directory_url: string;
      is_granular_bot_app: boolean;
      is_app_directory_approved: boolean;
      is_internal: boolean;
      additional_info: string;
      icons?: {
        image_32?: string;
        image_36?: string;
        image_48?: string;
        image_64?: string;
        image_72?: string;
        image_96?: string;
        image_128?: string;
        image_192?: string;
        image_512?: string;
        image_1024?: string;
        image_original?: string;
      };
    };
  };
  previous_resolution: {
    status: 'approved' | 'restricted';
    scopes: {
      name: string;
      description: string;
      is_dangerous: boolean;
      token_type: 'bot' | 'user' | 'app' | null;
    };
  } | null;
  is_user_app_collaborator: boolean;
  user: {
    id: string;
    name: string;
    email: string;
  };
  team: {
    id: string;
    name: string;
    domain: string;
  };
  scopes: {
    name: string;
    description: string;
    is_dangerous: boolean;
    token_type: 'bot' | 'user' | 'app' | null;
  };
  message: string;
  date_created: number;
}

export interface AppHomeOpenedEvent {
  type: 'app_home_opened';
  user: string;
  channel: string;
  tab?: 'home' | 'messages';
  view?: View;
  context?: AppContextChangedEvent['context'];
  event_ts: string;
}

export interface AppInstalledEvent {
  type: 'app_installed';
  app_id: string;
  app_name: string;
  app_owner_id: string;
  user_id: string;
  team_id: string;
  team_domain: string;
  event_ts: string;
}

export interface AppDeletedEvent {
  type: 'app_deleted';
  app_id: string;
  app_name: string;
  app_owner_id: string;
  team_id: string;
  team_domain: string;
  event_ts: string;
}

export interface AppUninstalledTeamEvent {
  type: 'app_uninstalled_team';
  app_id: string;
  app_name: string;
  app_owner_id: string;
  team_id: string;
  team_domain: string;
  user_id: string;
  event_ts: string;
}

// TODO: this is essentially the same as the `message` event, except for the type and that this uses `event_ts` instead
// of `ts`
export interface AppMentionEvent {
  type: 'app_mention';
  subtype?: string;
  bot_id?: string;
  bot_profile?: BotProfile;
  username?: string;
  team?: string;
  // user_team, source_team, and user_profile
  // can exist when the user who mentioned this bot is in a different workspace/org
  user_team?: string;
  source_team?: string;
  user_profile?: {
    name: string;
    first_name: string;
    real_name: string;
    display_name: string;
    team: string;
    is_restricted?: boolean;
    is_ultra_restricted?: boolean;
    avatar_hash?: string;
    image_72?: string;
  };
  user?: string;
  text: string;
  attachments?: MessageAttachment[];
  blocks?: (KnownBlock | Block)[];
  // TODO: Create and extend a file object definition
  files?: {
    id: string;
    created: number;
    timestamp: number;
    name: string;
    title: string;
    mimetype: string;
    filetype: string;
    pretty_type: string;
    user: string;
    user_team: string;
    editable: boolean;
    size: number;
    mode: string;
    is_external: boolean;
    external_type: string;
    is_public: boolean;
    public_url_shared: boolean;
    display_as_bot: boolean;
    username: string;
    url_private: string;
    url_private_download: string;
    media_display_type: string;
    thumb_pdf?: string;
    thumb_pdf_w?: number;
    thumb_pdf_h?: number;
    thumb_64?: string;
    thumb_80?: string;
    thumb_360?: string;
    thumb_360_w?: number;
    thumb_360_h?: number;
    thumb_480?: string;
    thumb_480_w?: number;
    thumb_480_h?: number;
    thumb_160?: string;
    thumb_720?: string;
    thumb_720_w?: number;
    thumb_720_h?: number;
    thumb_800?: string;
    thumb_800_w?: number;
    thumb_800_h?: number;
    thumb_960?: string;
    thumb_960_w?: number;
    thumb_960_h?: number;
    thumb_1024?: string;
    thumb_1024_w?: number;
    thumb_1024_h?: number;
    original_w?: number;
    original_h?: number;
    thumb_tiny?: string;
    permalink: string;
    permalink_public: string;
    is_starred: boolean;
    has_rich_preview: boolean;
    file_access: string;
  }[];
  upload?: boolean;
  display_as_bot?: boolean;
  edited?: {
    user: string;
    ts: string;
  };
  ts: string;
  channel: string;
  event_ts: string;
  thread_ts?: string;
  client_msg_id?: string;
}

export interface AppRateLimitedEvent {
  type: 'app_rate_limited';
  token: string;
  team_id: string;
  minute_rate_limited: number;
  api_app_id: string;
}

// TODO: this event doesn't use the envelope. write test cases to make sure it works without breaking, and figure out
// what exceptions need to be made to the related types to make this work
// https://docs.slack.dev/reference/events/app_rate_limited
// export interface AppRateLimitedEvent {
// }

export interface AppContextChangedEvent {
  type: 'app_context_changed';
  channel: string;
  user: string;
  context: {
    entities?: ((
      | {
          type: 'slack#/types/channel_id';
          value: string;
        }
      | {
          type: 'slack#/types/canvas_id';
          value: string;
        }
      | {
          type: 'slack#/types/list_id';
          value: string;
        }
      | {
          type: 'slack#/types/message_context';
          value: {
            message_ts: string;
            channel_id: string;
          };
        }
    ) & {
      team_id?: string;
      enterprise_id?: string;
    })[];
  };
  event_ts: string;
}

export interface AppUninstalledEvent {
  type: 'app_uninstalled';
}

export interface ManagedAppDeletedEvent {
  type: 'managed_app_deleted';
  app_id: string;
  event_ts: string;
}
