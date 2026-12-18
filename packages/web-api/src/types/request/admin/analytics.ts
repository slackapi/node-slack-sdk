import type { OptionalArgument } from '../../helpers';

import type { TokenOverridable } from '../common';

interface Date {
  /**
   * @description Date to retrieve the analytics data for, expressed as `YYYY-MM-DD` in UTC.
   * Required unless `metadata_only` is set to `true`.
   */
  date: string;
}
export interface MemberArgs extends Date {
  /**
   * @description The type of analytics to retrieve. The options are currently limited to
   * `member` (for grid member analytics) and `public_channel` (for public channel analytics).
   */
  type: 'member';
}
interface TypeChannel {
  /**
   * @description The type of analytics to retrieve. The options are currently limited to
   * `member` (for grid member analytics) and `public_channel` (for public channel analytics).
   */
  type: 'public_channel';
}
export interface PublicChannelWithDate extends TypeChannel, Date {
  /**
   * @description Retrieve metadata for the `type` of analytics indicated. Can be used only with `type` set to
   * `public_channel` analytics. Omit the date parameter when using this argument. Defaults to `false`.
   * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.getFile#metadata_only Public channel metadata}.
   */
  metadata_only?: false;
}
export interface PublicChannelWithMetadata extends TypeChannel {
  /**
   * @description Retrieve metadata for the `type` of analytics indicated. Can be used only with `type` set to
   * `public_channel` analytics. Omit the date parameter when using this argument. Defaults to `false`.
   * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.getFile#metadata_only Public channel metadata}.
   */
  metadata_only: true;
}
// when type=public_channel, either date must be provided, or metadata_only must be set to true, but not both
type PublicChannelArgs = PublicChannelWithDate | PublicChannelWithMetadata;

// https://docs.slack.dev/reference/methods/admin.analytics.channels.activity
export type AdminAnalyticsChannelsActivityArguments = OptionalArgument<
  TokenOverridable & {
    /**
     * @description The day to report on, as `YYYY-MM-DD` in UTC. Each metric counts that day's activity. Defaults to
     * the most recent day with data. The response's `available_date_range` gives the earliest and latest days you can
     * request.
     */
    date?: string;
    /**
     * @description Workspace ID to scope the results to. With an organization-level token, omit it for
     * organization-wide results. A workspace-level token may only pass its own workspace.
     */
    team_id?: string;
    /**
     * @description Which channels to include: `public` (the default), `private`, or `all`. `private` and `all` need
     * permission to view private channel analytics.
     */
    privacy?: 'public' | 'private' | 'all';
    /**
     * @description Comma-separated list of channel IDs to return, up to 500. Use `admin.analytics.channels.metadata`,
     * which supports searching by name, to find them. Slack Connect channels count as channels of each organization
     * connected to them. IDs that are not channels of the token's organization or workspace, such as a channel of
     * another organization, a group direct message, or an ID that is not a channel, are left out of the results, as are
     * channels outside `team_id` or `privacy`. If none of the IDs is a channel of the token's organization or
     * workspace, the method returns `invalid_arguments`. Omit to return every channel.
     */
    channel_ids?: string | string[];
    /**
     * @description Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
     * returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
     */
    cursor?: string;
    /**
     * @description Maximum number of channels to return. Max allowed is 500. A page can hold fewer, even none, before
     * the last one; keep paging while `response_metadata.next_cursor` is present.
     */
    limit?: number;
  }
>;

// https://docs.slack.dev/reference/methods/admin.analytics.channels.metadata
export type AdminAnalyticsChannelsMetadataArguments = OptionalArgument<
  TokenOverridable & {
    /**
     * @description Workspace ID to scope the results to. With an organization-level token, omit it for
     * organization-wide results. A workspace-level token may only pass its own workspace.
     */
    team_id?: string;
    /**
     * @description Which channels to include: `public` (the default), `private`, or `all`. `private` and `all` need
     * permission to view private channel analytics.
     */
    privacy?: 'public' | 'private' | 'all';
    /**
     * @description Space-delimited search terms matched against channel names. Only matching channels are returned.
     */
    query?: string;
    /**
     * @description Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
     * returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
     */
    cursor?: string;
    /**
     * @description Maximum number of channels to return. Max allowed is 500. A page can hold fewer, even none, before
     * the last one; keep paging while `response_metadata.next_cursor` is present.
     */
    limit?: number;
  }
>;

// https://docs.slack.dev/reference/methods/admin.analytics.getFile
export type AdminAnalyticsGetFileArguments = TokenOverridable & (MemberArgs | PublicChannelArgs);

// https://docs.slack.dev/reference/methods/admin.analytics.members.activity
export type AdminAnalyticsMembersActivityArguments = OptionalArgument<
  TokenOverridable & {
    /**
     * @description The day to report on, as `YYYY-MM-DD` in UTC. Each metric counts that day's activity. Defaults to
     * the most recent day with data. The response's `available_date_range` gives the earliest and latest days you can
     * request.
     */
    date?: string;
    /**
     * @description Workspace ID to scope the results to. With an organization-level token, omit it for
     * organization-wide results. A workspace-level token may only pass its own workspace.
     */
    team_id?: string;
    /** @description Comma-separated list of member types to include. Omit to include every member type. */
    member_types?:
      | (
          | 'regular_members'
          | 'single_channel_guests'
          | 'multi_channel_guests'
          | 'frontline_members'
          | 'org_owners'
          | 'org_admins'
          | 'workspace_owners'
          | 'workspace_admins'
          | 'invited'
        )[]
      | string;
    /**
     * @description Comma-separated list of user IDs to return. Use `admin.analytics.members.metadata`, which supports
     * searching by name and email, to find them; this method never returns names or email addresses. Up to 500 IDs.
     * Deactivated members may be included. Omit to return every member.
     */
    user_ids?: string | string[];
    /**
     * @description Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
     * returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
     */
    cursor?: string;
    /** @description Maximum number of members to return. Max allowed is 500. */
    limit?: number;
  }
>;

// https://docs.slack.dev/reference/methods/admin.analytics.members.metadata
export type AdminAnalyticsMembersMetadataArguments = OptionalArgument<
  TokenOverridable & {
    /**
     * @description Also return members deactivated on or after this day, as `YYYY-MM-DD` in UTC. Without it, only
     * active members are returned.
     */
    include_deactivated_since?: string;
    /**
     * @description Workspace ID to scope the results to. With an organization-level token, omit it for
     * organization-wide results. A workspace-level token may only pass its own workspace.
     */
    team_id?: string;
    /** @description Comma-separated list of member types to include. Omit to include every member type. */
    member_types?:
      | (
          | 'regular_members'
          | 'single_channel_guests'
          | 'multi_channel_guests'
          | 'frontline_members'
          | 'org_owners'
          | 'org_admins'
          | 'workspace_owners'
          | 'workspace_admins'
          | 'invited'
        )[]
      | string;
    /**
     * @description Space-delimited search terms matched against member names, and against email addresses when the
     * organization shows them. When the organization hides email addresses, or hides guest email addresses, the search
     * does not match on email at all, so a hidden address cannot be recovered by searching for it. Only matching
     * members are returned.
     */
    query?: string;
    /**
     * @description Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
     * returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
     */
    cursor?: string;
    /** @description Maximum number of members to return. Max allowed is 500. */
    limit?: number;
  }
>;

// https://docs.slack.dev/reference/methods/admin.analytics.messages.activity
export interface AdminAnalyticsMessagesActivityArguments extends TokenOverridable {
  /** @description Channel ID for channel of the message activity to query. */
  channel: string;
  /**
   * @description Oldest timestamp to include in the results. Defaults to 7 days before current time. If not passed
   * while still passing the `latest_ts` parameter, defaults to 7 days before `latest_ts`.
   */
  oldest_ts?: string;
  /**
   * @description Most recent timestamp to include in results. Defaults to current time. If not passed while still
   * passing the `oldest_ts` parameter, defaults to 7 days after `oldest_ts`.
   */
  latest_ts?: string;
  /**
   * @description Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
   * returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
   */
  cursor?: string;
  /** @description Maximum number of entries to return. Defaults to 50 if not passed. Max allowed is 100. */
  limit?: number;
}

// https://docs.slack.dev/reference/methods/admin.analytics.messages.metadata
export interface AdminAnalyticsMessagesMetadataArguments extends TokenOverridable {
  /** @description Channel ID for channel containing the messages to query. */
  channel: string;
  /** @description Oldest timestamp to include in the results */
  oldest_ts?: string;
  /** @description Most recent timestamp to include in the results. If not passed, defaults to current time. */
  latest_ts?: string;
  /**
   * @description Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
   * returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
   * See {@link https://docs.slack.dev/apis/web-api/pagination pagination} for more detail.
   */
  cursor?: string;
}

// https://docs.slack.dev/reference/methods/admin.analytics.slackbot.skills
export type AdminAnalyticsSlackbotSkillsArguments = OptionalArgument<
  TokenOverridable & {
    /**
     * @description The date to retrieve the analytics data for, expressed as `YYYY-MM-DD` in UTC. If not provided,
     * defaults to the latest date with available data. The response's `available_date_range` gives the earliest and
     * latest dates you can request.
     */
    date?: string;
    /**
     * @description Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
     * returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
     */
    cursor?: string;
    /**
     * @description Maximum number of skill entries to return per page, counted across all rows. Defaults to 500. Max
     * allowed is 1000.
     */
    limit?: number;
  }
>;

// https://docs.slack.dev/reference/methods/admin.analytics.slackbot.tools
export type AdminAnalyticsSlackbotToolsArguments = OptionalArgument<
  TokenOverridable & {
    /**
     * @description The date to retrieve the analytics data for, expressed as `YYYY-MM-DD` in UTC. If not provided,
     * defaults to the latest date with available data. The response's `available_date_range` gives the earliest and
     * latest dates you can request.
     */
    date?: string;
    /**
     * @description Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
     * returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
     */
    cursor?: string;
    /**
     * @description Maximum number of tool entries to return per page, counted across all rows. Defaults to 500. Max
     * allowed is 1000.
     */
    limit?: number;
  }
>;
