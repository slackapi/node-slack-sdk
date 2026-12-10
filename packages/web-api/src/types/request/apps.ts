import type { Overflow, PlainTextElement } from '@slack/types';

import type { OptionalArgument } from '../helpers';

import type { AppID, CursorPaginationEnabled, OAuthCredentials, TokenOverridable } from './common';
import type { Manifest } from './manifest';

// https://docs.slack.dev/reference/methods/apps.connections.open
export type AppsConnectionsOpenArguments = OptionalArgument<object>;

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

export interface UserConnectionPrimaryProvider {
  /**
   * @description Unique identifier for this provider within the app. Sent as the `value` of the **Connect** button and
   * the standalone **Disconnect** button in interaction payloads, which identifies the provider. Their `action_id`s are
   * always `auth_provider_connect` and `auth_provider_disconnect`. A **Disconnect** folded into your `accessory`
   * overflow menu arrives on that overflow's `action_id` instead. Maximum 150 characters.
   */
  value: string;
  /** @description Human-readable name of the provider. Maximum 75 characters. */
  name: PlainTextElement;
  /**
   * @description Whether this provider is currently connected or disconnected. Slack records this state for the user,
   * so an omitted value would be indistinguishable from an explicit `false` and silently mark the user as disconnected.
   */
  is_connected: boolean;
  /**
   * @description Brief description of what this connection enables. Shown only while the user isn't connected.
   * Maximum 150 characters.
   */
  description?: PlainTextElement;
  /**
   * @description URL for the provider icon image. Must be HTTPs format. Falls back to the app's avatar when absent. If
   * the image fails to load, Slack shows a default icon. Maximum 3,000 characters.
   */
  icon_url?: string;
  /**
   * @description OAuth redirect URL opened when the user clicks **Connect**. Must be HTTPs format on a host listed in
   * `features.user_connections.auth_hosts`, or
   * {@link https://docs.slack.dev/authentication/standardized-auth#local-development localhost while you develop}.
   * Maximum 3,000 characters.
   */
  auth_url?: string;
  /**
   * @description URL opened when the user clicks **Disconnect**. Must be HTTPs format on a host listed in
   * `features.user_connections.auth_hosts`, or
   * {@link https://docs.slack.dev/authentication/standardized-auth#local-development localhost while you develop}.
   * Maximum 3,000 characters.
   */
  disconnect_url?: string;
  /**
   * @description Display name of the connected account, shown when `is_connected` is `true`. Slack keeps it for up to
   * an hour to show your views and never saves it with a view, so send it every time you publish or update a view, and
   * republish a Home tab to keep showing it. Maximum 75 characters.
   */
  connected_identity?: PlainTextElement;
  /**
   * @description Additional context about the connection, such as an org, tenant, or workspace name. Kept the same way
   * as `connected_identity`. Maximum 75 characters.
   */
  connected_context?: PlainTextElement;
  /**
   * @description Overflow menu shown when connected (e.g., Switch accounts). Slack adds **Disconnect** as its first
   * option, so up to four of your own options are shown. Picking **Disconnect** arrives on this overflow's `action_id`
   * with a `selected_option.value` of `auth_provider_disconnect` and no provider `value`. Options of your own that use
   * that value are dropped. Don't use `auth_provider_connect` or `auth_provider_disconnect` as the overflow's
   * `action_id`.
   */
  accessory?: Overflow;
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
