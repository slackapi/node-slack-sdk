import type { OptionalTeamAssignable, TokenOverridable } from '../common';

interface ChannelIDs {
  /** @description One or more encoded channel IDs. */
  channel_ids: string | string[];
}

interface UsergroupID {
  /** @description ID of the IDP group to list/manage channels for. */
  usergroup_id: string;
}

// https://docs.slack.dev/reference/methods/admin.usergroups.addChannels
export interface AdminUsergroupsAddChannelsArguments
  extends ChannelIDs,
    UsergroupID,
    OptionalTeamAssignable,
    TokenOverridable {}

// https://docs.slack.dev/reference/methods/admin.usergroups.addTeams
export interface AdminUsergroupsAddTeamsArguments extends UsergroupID, TokenOverridable {
  /**
   * @description One or more encoded team (workspace) IDs.
   * Each workspace MUST belong to the organization associated with the token.
   */
  team_ids: string | string[];
  /**
   * @description When `true`, this method automatically creates new workspace accounts for the IDP group members.
   * Defaults to `false`.
   */
  auto_provision?: boolean;
}

// https://docs.slack.dev/reference/methods/admin.usergroups.addUsers
export interface AdminUsergroupsAddUsersArguments extends TokenOverridable {
  /** @description ID of the usergroup to add users to */
  id: string;
  /**
   * @description The encoded user IDs to add to the usergroup, provided as a JSON array or a comma-separated string.
   */
  users: string | string[];
}

// https://docs.slack.dev/reference/methods/admin.usergroups.create
export interface AdminUsergroupsCreateArguments extends TokenOverridable {
  /** @description Unique name for the usergroup */
  name: string;
  /** @description Optional handle used to mention the usergroup in channel, must be unique */
  handle?: string;
  /** @description Optional purpose that describes what the usergroup is about */
  purpose?: string;
  /**
   * @description Configure whether or not this usergroup should be visible in the client. On an Enterprise+ workspace
   * usergroups are always visible, so `false` is rejected with `restricted_action`.
   */
  is_visible?: boolean;
}

// https://docs.slack.dev/reference/methods/admin.usergroups.fetch
export interface AdminUsergroupsFetchArguments extends TokenOverridable {
  /** @description ID of the usergroup to fetch */
  id: string;
}

// https://docs.slack.dev/reference/methods/admin.usergroups.listChannels
export interface AdminUsergroupsListChannelsArguments extends UsergroupID, OptionalTeamAssignable, TokenOverridable {
  /** @description Flag to include or exclude the count of members per channel. */
  include_num_members?: boolean;
}

// https://docs.slack.dev/reference/methods/admin.usergroups.removeChannels
export interface AdminUsergroupsRemoveChannelsArguments extends ChannelIDs, UsergroupID, TokenOverridable {}

// https://docs.slack.dev/reference/methods/admin.usergroups.removeTeams
export interface AdminUsergroupsRemoveTeamsArguments extends TokenOverridable {
  /** @description An encoded usergroup (IDP Group) ID. */
  usergroup_id: string;
  /**
   * @description A comma separated list of encoded team (workspace) IDs. Each workspace MUST belong to the organization
   * associated with the token.
   */
  team_ids: string | string[];
}

// https://docs.slack.dev/reference/methods/admin.usergroups.removeUsers
export interface AdminUsergroupsRemoveUsersArguments extends TokenOverridable {
  /** @description ID of the usergroup to remove users from */
  id: string;
  /**
   * @description The encoded user IDs to remove from the usergroup, provided as a JSON array or a comma-separated
   * string.
   */
  users: string | string[];
}

// https://docs.slack.dev/reference/methods/admin.usergroups.update
export interface AdminUsergroupsUpdateArguments extends TokenOverridable {
  /** @description ID of the usergroup to update */
  id: string;
  /** @description The name of the group. */
  name?: string;
  /** @description The handle used for mentioning the group in a channel, must be unique. */
  handle?: string;
  /** @description The usergroup's purpose or description. */
  description?: string;
  /**
   * @description Configure whether or not this usergroup should be visible in the client. On an Enterprise+ workspace
   * usergroups are always visible, so `false` is rejected with `restricted_action`.
   */
  is_visible?: boolean;
}

// https://docs.slack.dev/reference/methods/admin.usergroups.uploadUsers
export interface AdminUsergroupsUploadUsersArguments extends TokenOverridable {
  /** @description ID of the usergroup to upload users to */
  id: string;
  /** @description Csv of users to upload in format member id, email */
  file?: Buffer;
}
