import type { View } from '@slack/types';

import type { TokenOverridable } from './common';

export interface BaseViewsArguments {
  /** @description A {@link https://docs.slack.dev/surfaces/modals view payload}. */
  view: View;
}

export interface ViewTriggerId {
  /** @description Exchange a trigger to post to the user. */
  trigger_id: string;
}
export interface ViewInteractivityPointer {
  /** @description Exchange an interactivity pointer to post to the user. */
  interactivity_pointer: string;
}

// https://docs.slack.dev/reference/methods/views.open
export type ViewsOpenArguments = BaseViewsArguments & TokenOverridable & (ViewTriggerId | ViewInteractivityPointer);

// https://docs.slack.dev/reference/methods/views.push
export type ViewsPushArguments = BaseViewsArguments & TokenOverridable & (ViewTriggerId | ViewInteractivityPointer);

export interface ViewHash {
  /**
   * @description A string that represents view state to protect against possible race conditions.
   * @see {@link https://docs.slack.dev/surfaces/modals#handling_race_conditions Avoiding race conditions when using views}.
   */
  hash?: string;
}

// https://docs.slack.dev/reference/methods/views.publish
export interface ViewsPublishArguments extends BaseViewsArguments, TokenOverridable, ViewHash {
  /** @description `id` of the user you want publish a view to. */
  user_id: string;
}

export interface ViewExternalId {
  /**
   * @description A unique identifier of the view set by the developer. Must be unique for all views on a team.
   * Max length of 255 characters. Either `view_id` or `external_id` is required.
   */
  external_id: string;
}
export interface ViewViewId {
  /**
   * @description A unique identifier of the view to be updated. Either `view_id` or `external_id` is required.
   */
  view_id: string;
}

// https://docs.slack.dev/reference/methods/views.update
export type ViewsUpdateArguments = BaseViewsArguments & TokenOverridable & (ViewExternalId | ViewViewId) & ViewHash;
