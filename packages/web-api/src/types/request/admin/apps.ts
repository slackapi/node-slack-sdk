import type { OptionalArgument } from '../../helpers';

import type { AppID, CursorPaginationEnabled, TeamID, TokenOverridable } from '../common';

export interface RequestID {
  /** @description The id of the request. */
  request_id: string;
}
// Models either app_id or request_id - but not both.
type AppOrRequestID = (AppID & { request_id?: never }) | (RequestID & { app_id?: never });
export interface EnterpriseID {
  /** @description The ID of the enterprise. */
  enterprise_id: string;
}
// Models either enterprise_id or team_id - but not both.
type TeamOrEnterpriseID = (EnterpriseID & { team_id?: never }) | (TeamID & { enterprise_id?: never });
export interface Certified {
  /**
   * @description Include certified apps. Defaults to `false`.
   */
  certified?: boolean;
}

// https://docs.slack.dev/reference/methods/admin.apps.activities.list
export type AdminAppsActivitiesListArguments = OptionalArgument<
  Partial<AppID> &
    Partial<TeamID> &
    TokenOverridable &
    CursorPaginationEnabled & {
      /**
       * @description The component ID of log events to be returned. Will be `FnXXXXXX` for functions,
       * and `WfXXXXXX` for worflows.
       */
      component_id?: string;
      /** @description The component type of log events to be returned. */
      component_type?: 'events_api' | 'workflows' | 'functions' | 'tables';
      /** @description The event type of log events to be returned. */
      log_event_type?: string;
      /** @description The latest timestamp of the log to retrieve (epoch microseconds). */
      max_date_created?: number;
      /** @description The earliest timestamp of the log to retrieve (epoch microseconds). */
      min_date_created?: number;
      /** @description The minimum log level of the log events to be returned. Defaults to `info`. */
      min_log_level?: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';
      /** @description The direction you want the data sorted by (always by timestamp). */
      sort_direction?: 'asc' | 'desc';
      /** @description The source of log events to be returned. */
      source?: 'slack' | 'developer';
      /** @description The trace ID of log events to be returned. */
      trace_id?: string;
    }
>;

// https://docs.slack.dev/reference/methods/admin.apps.approve
export type AdminAppsApproveArguments = AppOrRequestID &
  TeamOrEnterpriseID &
  TokenOverridable & {
    /**
     * @description Auto-create an Admin-Approved App automation rule that pre-approves future child app installs
     * from this manager app.
     */
    allow_child_auto_install?: boolean;
    /** @description Bot scopes to approve for the app */
    bot_scopes?: string;
    /** @description User scopes to approve for the app */
    user_scopes?: string;
  };

// https://docs.slack.dev/reference/methods/admin.apps.approved.list
export type AdminAppsApprovedListArguments = Partial<TeamOrEnterpriseID> &
  TokenOverridable &
  CursorPaginationEnabled &
  Certified;

// https://docs.slack.dev/reference/methods/admin.apps.clearResolution
export type AdminAppsClearResolutionArguments = AppID & TeamOrEnterpriseID & TokenOverridable;

// https://docs.slack.dev/reference/methods/admin.apps.config.lookup
export interface AdminAppsConfigLookupArguments extends TokenOverridable {
  /** @description An array of app IDs to get app configs for. */
  app_ids: string[];
  /** @description return apps with the corresponding rich link preview layouts */
  rich_link_preview_types?: ('all_details' | 'limited_details' | 'no_preview' | 'default_to_global_setting')[];
}

// https://docs.slack.dev/reference/methods/admin.apps.config.set
export interface AdminAppsConfigSetArguments extends AppID, TokenOverridable {
  /** @description Domain restrictions for the app. */
  domain_restrictions?: {
    /** @description Sets allowed URLs for the app. */
    urls?: string[];
    /** @description Sets emails for connector authorization. */
    emails?: string[];
  };
  /** @description Indicates the app-level override for rich link preview. Unsupported for free teams. */
  rich_link_preview_type?: 'all_details' | 'limited_details' | 'no_preview' | 'default_to_global_setting';
  /** @description The workflow auth permission. */
  workflow_auth_strategy?: 'builder_choice' | 'end_user_only';
}

// https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.list
export type AdminAppsMcpServersListArguments = OptionalArgument<TokenOverridable & CursorPaginationEnabled>;

// https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.permissions.list
export type AdminAppsMcpServersPermissionsListArguments = AppID & TokenOverridable;

// https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.permissions.set
export interface AdminAppsMcpServersPermissionsSetArguments extends AppID, TokenOverridable {
  /** @description Encoded ID of the MCP server. */
  server_id: string;
  /** @description The type of permission that defines who can use this MCP server. */
  permission_type: 'everyone' | 'named_entities' | 'named_entities_exclude' | 'no_one';
  /** @description List of user IDs to set for named_entities or named_entities_exclude. */
  user_ids?: string[];
  /** @description List of encoded usergroup IDs. */
  usergroup_ids?: string[];
}

interface AdminAppsPermissionsAddEntities {
  /** @description List of user IDs to allow for named_entities visibility */
  user_ids?: string[];
  /** @description List of encoded usergroup IDs */
  usergroup_ids?: string[];
  /**
   * @description List of encoded channel IDs to add to the channel restriction list. Interpretation depends on the
   * app's `channel_restriction_mode`, which is configured via the `admin.apps.permissions.set` method.
   */
  channel_ids?: string[];
}

// https://docs.slack.dev/reference/methods/admin.apps.permissions.add
export type AdminAppsPermissionsAddArguments = TokenOverridable & {
  /** @description Encoded ID of the app */
  app_id: string;
} & (
    | (AdminAppsPermissionsAddEntities & { user_ids: [string, ...string[]] })
    | (AdminAppsPermissionsAddEntities & { usergroup_ids: [string, ...string[]] })
    | (AdminAppsPermissionsAddEntities & { channel_ids: [string, ...string[]] })
  );

// https://docs.slack.dev/reference/methods/admin.apps.permissions.list
export interface AdminAppsPermissionsListArguments extends TokenOverridable {
  /** @description Encoded ID of the app */
  app_id: string;
}

interface AdminAppsPermissionsRemoveEntities {
  /** @description List of user IDs whose named_entities access will be revoked */
  user_ids?: string[];
  /** @description List of encoded usergroup IDs */
  usergroup_ids?: string[];
  /**
   * @description List of encoded channel IDs to remove from the channel restriction list. Interpretation depends on the
   * app's `channel_restriction_mode`, which is configured via the `admin.apps.permissions.set` method.
   */
  channel_ids?: string[];
}

// https://docs.slack.dev/reference/methods/admin.apps.permissions.remove
export type AdminAppsPermissionsRemoveArguments = TokenOverridable & {
  /** @description Encoded ID of the app */
  app_id: string;
} & (
    | (AdminAppsPermissionsRemoveEntities & { user_ids: [string, ...string[]] })
    | (AdminAppsPermissionsRemoveEntities & { usergroup_ids: [string, ...string[]] })
    | (AdminAppsPermissionsRemoveEntities & { channel_ids: [string, ...string[]] })
  );

interface AdminAppsPermissionsSetEntities {
  /** @description List of user IDs to allow for named_entities visibility */
  user_ids?: string[];
  /**
   * @description List of encoded usergroup IDs the permission applies to. With named_entities the listed groups may
   * access the app; with named_entities_exclude they may not
   */
  usergroup_ids?: string[];
}

type AdminAppsPermissionsSetChannelRestriction =
  | {
      /** @description The mode that defines where the app can be used in channels */
      channel_restriction_mode?: 'all_channels';
      channel_ids?: never;
    }
  | {
      /** @description The mode that defines where the app can be used in channels */
      channel_restriction_mode: 'specific_channels' | 'all_channels_except';
      /**
       * @description List of encoded channel IDs for channel restrictions. Semantics depend on
       * channel_restriction_mode: allowlist for specific_channels, exclusion list for all_channels_except
       */
      channel_ids: [string, ...string[]];
    };

// https://docs.slack.dev/reference/methods/admin.apps.permissions.set
export type AdminAppsPermissionsSetArguments = TokenOverridable & {
  /** @description Encoded ID of the app */
  app_id: string;
} & (
    | ({
        /** @description The type of permission that defines who can access the app */
        permission_type: 'everyone';
        user_ids?: never;
        usergroup_ids?: never;
      } & AdminAppsPermissionsSetChannelRestriction)
    | ({
        /** @description The type of permission that defines who can access the app */
        permission_type: 'named_entities' | 'named_entities_exclude';
      } & (
        | (AdminAppsPermissionsSetEntities & { user_ids: [string, ...string[]] })
        | (AdminAppsPermissionsSetEntities & { usergroup_ids: [string, ...string[]] })
      ) &
        AdminAppsPermissionsSetChannelRestriction)
    | {
        /** @description The type of permission that defines who can access the app */
        permission_type: 'no_one';
        user_ids?: never;
        usergroup_ids?: never;
        channel_restriction_mode?: never;
        channel_ids?: never;
      }
  );

// https://docs.slack.dev/reference/methods/admin.apps.requests.cancel
export type AdminAppsRequestsCancelArguments = RequestID & TeamOrEnterpriseID & TokenOverridable;

// https://docs.slack.dev/reference/methods/admin.apps.requests.list
export type AdminAppsRequestsListArguments = TeamOrEnterpriseID &
  Certified &
  TokenOverridable &
  CursorPaginationEnabled;

// https://docs.slack.dev/reference/methods/admin.apps.restrict
export type AdminAppsRestrictArguments = AppOrRequestID & TeamOrEnterpriseID & TokenOverridable;

// https://docs.slack.dev/reference/methods/admin.apps.restricted.list
export type AdminAppsRestrictedListArguments = TeamOrEnterpriseID &
  Certified &
  TokenOverridable &
  CursorPaginationEnabled;

type AdminAppsUninstallTeamOrEnterpriseID =
  | {
      /**
       * @description The enterprise to completely uninstall the application from (across all workspaces). With an
       * org-level token, this or `team_ids` is required.
       */
      enterprise_id: string;
      team_id?: never;
      team_ids?: never;
    }
  | {
      enterprise_id?: never;
      team_id?: never;
      /**
       * @description IDs of the teams to uninstall from (max 100). With an org-level token, this or `enterprise_id` is
       * required.
       */
      team_ids: string;
    }
  | {
      enterprise_id?: never;
      /** @deprecated Slack does not use this. Use `team_ids`. */
      team_id: string;
      /**
       * @description IDs of the teams to uninstall from (max 100). With an org-level token, this or `enterprise_id` is
       * required.
       */
      team_ids?: string;
    };

// https://docs.slack.dev/reference/methods/admin.apps.uninstall
export type AdminAppsUninstallArguments = AppID & AdminAppsUninstallTeamOrEnterpriseID & TokenOverridable;
