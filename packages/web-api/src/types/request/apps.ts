import type { AuthProviderBlock, PlainTextElement } from '@slack/types';

import type { OptionalArgument } from '../helpers';

import type { AppID, CursorPaginationEnabled, OAuthCredentials, TokenOverridable } from './common';
import type { Manifest } from './manifest';

// https://docs.slack.dev/reference/methods/apps.auth.external.delete
export type AppsAuthExternalDeleteArguments = OptionalArgument<
  Partial<AppID> &
    TokenOverridable & {
      /** @description The provider key of the provider whose tokens you want to delete */
      provider_key?: string;
      /** @description The id of the token that you want to delete */
      external_token_id?: string;
    }
>;

// https://docs.slack.dev/reference/methods/apps.auth.external.get
export interface AppsAuthExternalGetArguments extends TokenOverridable {
  /** @description The id of the token you want to get the token for */
  external_token_id: string;
  /** @description Always refresh existing token before returning even when the token has not expired */
  force_refresh?: boolean;
}

// https://docs.slack.dev/reference/methods/apps.collaborators.add
export interface AppsCollaboratorsAddArguments extends AppID, TokenOverridable {
  /** @description The ID of the user to add as a collaborator. */
  user_id: string;
}

// https://docs.slack.dev/reference/methods/apps.collaborators.list
export interface AppsCollaboratorsListArguments extends AppID, TokenOverridable {
  /**
   * @description Set `cursor` to `next_cursor` returned by the previous call to list items in the next page.
   */
  cursor?: string;
  /**
   * @description The maximum number of items to return. Must be between 1 - 1000 both inclusive. Default is `100`.
   */
  limit?: number;
}

// https://docs.slack.dev/reference/methods/apps.collaborators.remove
export interface AppsCollaboratorsRemoveArguments extends AppID, TokenOverridable {
  /** @description The ID of the user to remove as a collaborator. */
  user_id: string;
}

// https://docs.slack.dev/reference/methods/apps.connectManager
export interface AppsConnectManagerArguments extends AppID, TokenOverridable {}

// https://docs.slack.dev/reference/methods/apps.connections.open
export type AppsConnectionsOpenArguments = OptionalArgument<object>;

// https://docs.slack.dev/reference/methods/apps.disconnectManager
export interface AppsDisconnectManagerArguments extends AppID, TokenOverridable {}

// https://docs.slack.dev/reference/methods/apps.event.authorizations.list
export interface AppsEventAuthorizationsListArguments extends TokenOverridable, CursorPaginationEnabled {
  event_context: string;
}

// https://docs.slack.dev/reference/methods/apps.icon.set
export interface AppsIconSetArguments extends AppID, TokenOverridable {
  /** @description File contents via `multipart/form-data`. */
  file?: Buffer;
  /** @description URL of a publicly hosted image. */
  url?: string;
}

// https://docs.slack.dev/reference/methods/apps.managed.permissions.set
export interface AppsManagedPermissionsSetArguments extends AppID, TokenOverridable {
  /**
   * @description Who can interact with the app. Use `everyone` to allow all members, or `app_owner` to restrict access
   * to the app's owner.
   */
  permissions: 'app_owner' | 'everyone';
}

// https://docs.slack.dev/reference/methods/apps.managed.teamAccess.revoke
export interface AppsManagedTeamAccessRevokeArguments extends TokenOverridable {
  /**
   * @description Encoded ID of the managed app to revoke workspace access from. Must be an app the calling manager app
   * manages.
   */
  app_id: string;
  /**
   * @description The workspaces to revoke the app's access on. Workspace IDs only: an enterprise ID is rejected, so
   * this method can never revoke the app across the whole org, and it never clears the org-wide install or the setting
   * that grants workspaces created later. A workspace the app has no grant on is accepted and ignored, so the same
   * request can safely be sent again.
   */
  team_ids: [string, ...string[]];
  /**
   * @description Set to `true` to also stop the app being granted automatically on workspaces created later. An
   * org-wide `apps.managedInstall` marks the app for that, and revoking workspaces does not undo it, so an app revoked
   * everywhere otherwise comes back on the next workspace the org creates. Applied before any grant is removed, so a
   * failed request leaves the app's current grants untouched and is safe to retry.
   */
  exclude_future_workspaces?: boolean;
}

type AppsManagedInstallTeams =
  | {
      /**
       * @description When called with an org token, one can specify a single workspace within that org to create a grant
       * on, or provide the enterprise ID to grant to all workspaces. Mutually exclusive with `team_ids`. This field will be
       * ignored if the API call is sent using a workspace-level token.
       */
      team_id?: string;
      team_ids?: never;
    }
  | {
      team_id?: never;
      /**
       * @description When called with an org token, the workspaces within that org to create grants on. Workspace IDs
       * only: unlike `team_id`, an enterprise ID is rejected, so this argument can never fan the install out to the whole
       * org and never marks the app for future workspaces. Mutually exclusive with `team_id`. Ignored if the API call is
       * sent using a workspace-level token.
       */
      team_ids?: [string, ...string[]];
    };

interface AppsManagedInstallOptions {
  /**
   * @description Only applies when the install grants the app to every workspace in the org (an org token with no
   * `team_id`, or the enterprise ID passed as `team_id`). By default such an install also marks the app to be granted
   * automatically on workspaces created later. Set to `true` to grant only the workspaces that exist now, leaving later
   * ones to a subsequent `apps.managedInstall` call. Ignored when `team_id` names a single workspace or when `team_ids`
   * is used, neither of which grants future workspaces.
   */
  exclude_future_workspaces?: boolean;
  /**
   * @description List of bot scopes to request for the managed app. Must be a subset of the app's configured bot
   * scopes. Defaults to all configured bot scopes if omitted.
   */
  bot_scopes?: string[];
  /**
   * @description List of user scopes to request for the managed app, for a user token issued to the calling user. Must
   * be a subset of the app's configured user scopes. Defaults to all configured user scopes if omitted. Only for
   * manager apps enabled for user scopes, and only with a user token: rejected with
   * `user_scopes_not_allowed_for_bot_token` on a bot token.
   */
  user_scopes?: string[];
  /**
   * @description Set to `true` to file an admin approval request for the calling user when the install would return
   * `app_approval_request_eligible`; returns `app_approval_request_pending` with `request_id` instead. Scope and app
   * errors are checked first. User tokens only.
   */
  request_approval?: boolean;
  /**
   * @description Reason shown to admins on the request filed by `request_approval`. Plain text: `<` and `>` are
   * rejected. Defaults to one naming the manager app and the user.
   */
  approval_request_reason?: string;
}

// https://docs.slack.dev/reference/methods/apps.managedInstall
export type AppsManagedInstallArguments = AppID &
  AppsManagedInstallTeams &
  AppsManagedInstallOptions &
  TokenOverridable;

// https://docs.slack.dev/reference/methods/apps.manifest.create
export interface AppsManifestCreateArguments extends TokenOverridable {
  manifest: Manifest;
}

// https://docs.slack.dev/reference/methods/apps.manifest.delete
export interface AppsManifestDeleteArguments extends AppID, TokenOverridable {}

// https://docs.slack.dev/reference/methods/apps.manifest.export
export interface AppsManifestExportArguments extends AppID, TokenOverridable {}

// https://docs.slack.dev/reference/methods/apps.manifest.update
export interface AppsManifestUpdateArguments extends AppID, TokenOverridable {
  manifest: Manifest;
}

// https://docs.slack.dev/reference/methods/apps.manifest.validate
export interface AppsManifestValidateArguments extends Partial<AppID>, TokenOverridable {
  manifest: Manifest;
}

interface UserConnectionConnectedUserIDs {
  /**
   * @description IDs of users connected to the app.
   * One of `connected_user_ids` or `disconnected_user_ids` is required; combined they may not exceed 1000.
   */
  connected_user_ids: string[];
  disconnected_user_ids?: string[];
}

interface UserConnectionDisconnectedUserIDs {
  connected_user_ids?: string[];
  /**
   * @description IDs of users not connected to the app.
   * One of `connected_user_ids` or `disconnected_user_ids` is required; combined they may not exceed 1000.
   */
  disconnected_user_ids: string[];
}

// https://docs.slack.dev/reference/methods/apps.user.connection.bulkUpdate
export type AppsUserConnectionBulkUpdateArguments = TokenOverridable &
  (UserConnectionConnectedUserIDs | UserConnectionDisconnectedUserIDs);

export interface UserConnectionPrimaryProvider extends Omit<AuthProviderBlock, 'type' | 'block_id' | 'fallback'> {
  /**
   * @description Whether this provider is currently connected or disconnected. Slack records this state for the user,
   * so an omitted value is rejected with `invalid_arguments` instead of defaulting to `false`.
   */
  is_connected: boolean;
  /** @description Display name of the connected account, shown when `is_connected` is `true`. Maximum 75 characters. */
  connected_identity?: PlainTextElement;
  /**
   * @description Additional context about the connection, such as an org, tenant, or workspace name. Maximum 75
   * characters.
   */
  connected_context?: PlainTextElement;
}

interface UserConnectionTriggerID {
  /** @description The `trigger_id` from the `user_connection` interactive callback. Opens a new modal. */
  trigger_id: string;
}

interface UserConnectionUserID {
  /**
   * @description The user whose auth modal to update. Required when `trigger_id` is omitted, and ignored when it is
   * present.
   */
  user_id: string;
}

// https://docs.slack.dev/reference/methods/apps.user.connection.requestAuth
export type AppsUserConnectionRequestAuthArguments = TokenOverridable &
  (UserConnectionTriggerID | UserConnectionUserID) & {
    /** @description The connection to render. Its `icon_url` defaults to the app's own avatar when omitted. */
    primary_provider: UserConnectionPrimaryProvider;
  };

// https://docs.slack.dev/reference/methods/apps.user.connection.update
export interface AppsUserConnectionUpdateArguments extends TokenOverridable {
  /** @description The identifier for the user receiving the status update. */
  user_id: string;
  /** @description The connection status value to assign to the user. `connected` or `disconnected`. */
  status: string;
}

// https://docs.slack.dev/reference/methods/apps.uninstall
export interface AppsUninstallArguments
  extends Pick<OAuthCredentials, 'client_id' | 'client_secret'>,
    TokenOverridable {}
