// This file contains objects documented here: https://docs.slack.dev/reference/block-kit/block-elements

import type { RichTextBlock } from './blocks';
import type {
  ColorScheme,
  Option,
  PlainTextElement,
  PlainTextOption,
  SlackFileImageObject,
  UrlImageObject,
} from './composition-objects';
import type {
  Actionable,
  Confirmable,
  Dispatchable,
  Focusable,
  MaxItemsSelectable,
  Placeholdable,
  RichTextBorderable,
  RichTextStyleable,
  URLRespondable,
} from './extensions';

/**
 * @description Allows users a direct path to performing basic actions.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/button-element Button element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interactionThis is an interactive component - see our guide to enabling interactivity}.
 */
export interface Button extends Actionable, Confirmable {
  /**
   * @description The type of element. In this case `type` is always `button`.
   */
  type: 'button';
  /**
   * @description A {@link PlainTextElement} that defines the button's text. `text` may truncate with ~30 characters.
   * Maximum length for the text in this field is 75 characters.
   */
  text: PlainTextElement;
  /**
   * @description The value to send along with the {@link https://docs.slack.dev/interactivity/handling-user-interaction#payloads interaction payload}.
   * Maximum length for this field is 2000 characters.
   */
  value?: string;
  /**
   * @description A URL to load in the user's browser when the button is clicked. Maximum length for this field is 3000
   * characters. If you're using `url`, you'll still receive an {@link https://docs.slack.dev/interactivity/handling-user-interaction#payloads interaction payload}
   * and will need to send an {@link https://docs.slack.dev/interactivity/handling-user-interaction#acknowledgment_response acknowledgement response}.
   */
  url?: string;
  /**
   * @description Decorates buttons with alternative visual color schemes. Use this option with restraint.
   * `primary` gives buttons a green outline and text, ideal for affirmation or confirmation actions. `primary` should
   * only be used for one button within a set.
   * `danger` gives buttons a red outline and text, and should be used when the action is destructive. Use `danger` even
   * more sparingly than primary.
   * If you don't include this field, the default button style will be used.
   */
  style?: ColorScheme;
  /**
   * @description A label for longer descriptive text about a button element. This label will be read out by screen
   * readers instead of the button `text` object. Maximum length for this field is 75 characters.
   */
  accessibility_label?: string;
  /**
   * @description A prompt sent to Slackbot when the button is clicked, if Slackbot AI is available to the user.
   * Maximum length for this field is 4000 characters.
   */
  agent_prompt?: string;
  /**
   * @description Short text shown instead of the full `agent_prompt` in the user's Slackbot message. Requires
   * `agent_prompt` and defaults to the button's `text`.
   */
  agent_prompt_display?: string;
  /**
   * @description An array of user IDs for which the button appears. If not provided, the button is visible to all users.
   */
  visible_to_user_ids?: string[];
}

/**
 * @description Allows users to choose multiple items from a list of options.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/checkboxes-element Checkboxes element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface Checkboxes extends Actionable, Confirmable, Focusable {
  /**
   * @description The type of element. In this case `type` is always `checkboxes`.
   */
  type: 'checkboxes';
  /**
   * @description An array of {@link Option} objects that exactly matches one or more of the options within `options`.
   * These options will be selected when the checkbox group initially loads.
   */
  initial_options?: Option[];
  /**
   * @description An array of {@link Option} objects. A maximum of 10 options are allowed.
   */
  options: Option[];
}

/**
 * @description Allows users to select a date from a calendar style UI.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/date-picker-element Date picker element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface Datepicker extends Actionable, Confirmable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `datepicker`.
   */
  type: 'datepicker';
  /**
   * @description The initial date that is selected when the element is loaded.
   * This should be in the format `YYYY-MM-DD`.
   */
  initial_date?: string;
}

/**
 * @description Allows users to select both a date and a time of day, formatted as a Unix timestamp. On desktop
 * clients, this time picker will take the form of a dropdown list and the date picker will take the form of a dropdown
 * calendar. Both options will have free-text entry for precise choices. On mobile clients, the time picker and date
 * picker will use native UIs.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/datetime-picker-element Datetime picker element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface DateTimepicker extends Actionable, Confirmable, Focusable {
  /**
   * @description The type of element. In this case `type` is always `datetimepicker`.
   */
  type: 'datetimepicker';
  /**
   * @description The initial date and time that is selected when the element is loaded, represented as a UNIX
   * timestamp in seconds. This should be in the format of 10 digits, for example `1628633820` represents the date and
   * time August 10th, 2021 at 03:17pm PST.
   */
  initial_date_time?: number;
}

/**
 * @description Allows user to enter an email into a single-line field.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/email-input-element Email input element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface EmailInput extends Actionable, Dispatchable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `email_text_input`.
   */
  type: 'email_text_input';
  /**
   * @description The initial value in the email input when it is loaded.
   */
  initial_value?: string;
}

/**
 * @description Buttons to indicate positive or negative feedback.
 */
export interface FeedbackButtons extends Actionable {
  /**
   * @description The type of block. For a feedback buttons block, `type` is always `feedback_buttons`.
   * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/feedback-buttons-element Feedback buttons element reference}.
   */
  type: 'feedback_buttons';
  /**
   * @description A button to indicate positive feedback.
   * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/feedback-buttons-element/#button-object-fields Feedback buttons object fields reference}.
   */
  positive_button: {
    /**
     * @description Defines an object containing some text.
     * @see {@link https://docs.slack.dev/reference/block-kit/composition-objects/text-object Text object reference}.
     */
    text: PlainTextElement;
    /**
     * @description A label for longer descriptive text about a button element. This label will be read out by screen readers instead of the button `text` object. Maximum length for this field is 75 characters.
     */
    accessibility_label?: string;
    /**
     * @description The positive feedback button value.
     */
    value: string;
  };
  /**
   * @description A button to indicate negative feedback.
   * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/feedback-buttons-element/#button-object-fields Feedback buttons object fields reference}.
   */
  negative_button: {
    /**
     * @description Defines an object containing some text.
     * @see {@link https://docs.slack.dev/reference/block-kit/composition-objects/text-object Text object reference}.
     */
    text: PlainTextElement;
    /**
     * @description A label for longer descriptive text about a button element. This label will be read out by screen readers instead of the button `text` object. Maximum length for this field is 75 characters.
     */
    accessibility_label?: string;
    /**
     * @description The negative feedback button value.
     */
    value: string;
  };
}

/**
 * @description Allows user to upload files. In order to use the `file_input` element within your app,
 * your app must have the `files:read` scope.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/file-input-element File input element reference}.
 */
export interface FileInput extends Actionable {
  /**
   * @description The type of element. In this case `type` is always `file_input`.
   */
  type: 'file_input';
  /**
   * @description An array of valid {@link https://docs.slack.dev/reference/objects/file-object file extensions} that will be accepted
   * for this element. All file extensions will be accepted if `filetypes` is not specified. This validation is provided
   * for convenience only, and you should perform your own file type validation based on what you expect to receive.
   */
  filetypes?: string[];
  /**
   * @description Maximum number of files that can be uploaded for this `file_input` element. Minimum of `1`, maximum of
   * `10`. Defaults to `10` if not specified.
   */
  max_files?: number;
}

/**
 * @description An icon button to perform actions.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/icon-button-element Icon button element reference}.
 */
export interface IconButton extends Actionable, Confirmable {
  /**
   * @description The type of element. In this case `type` is always `icon_button`.
   */
  type: 'icon_button';
  /**
   * @description The icon to show.
   * @example trash
   */
  icon: string;
  /**
   * @description Defines an object containing some text.
   * @see {@link https://docs.slack.dev/reference/block-kit/composition-objects/text-object Text object reference}.
   */
  text: PlainTextElement;
  /**
   * @description A label for longer descriptive text about a button element. This label will be read out by screen readers instead of the button `text` object. Maximum length for this field is 75 characters.
   */
  accessibility_label?: string;
  /**
   * @description The button value.
   */
  value?: string;
  /**
   * @description User IDs for which the icon appears.
   */
  visible_to_user_ids?: string[];
}

/**
 * @description Displays an image as part of a larger block of content. Use this `image` block if you want a block with
 * only an image in it.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/image-element Image element reference}.
 */
export type ImageElement = {
  /**
   * @description The type of element. In this case `type` is always `image`.
   */
  type: 'image';
  /**
   * @description A plain-text summary of the image. This should not contain any markup.
   */
  alt_text: string;
} & (UrlImageObject | SlackFileImageObject);

/*
 * Multi-select and Select menus follow
 */

// Selects and Multiselects are available in different surface areas so I've separated them here
/**
 * @description Allows users to choose an option from a drop down menu.
 * The select menu also includes type-ahead functionality, where a user can type a part or all of an option string to
 * filter the list. There are different types of select menu elements that depend on different data sources for their
 * lists of options: {@link StaticSelect}, {@link ExternalSelect}, {@link UsersSelect}, {@link ConversationsSelect},
 * {@link ChannelsSelect}.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element Select menu element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export type Select = UsersSelect | StaticSelect | ConversationsSelect | ChannelsSelect | ExternalSelect;

/**
 * @description Allows users to select multiple items from a list of options.
 * Just like regular {@link Select}, multi-select menus also include type-ahead functionality, where a user can type a
 * part or all of an option string to filter the list.
 * There are different types of multi-select menu that depend on different data sources for their lists of options:
 * {@link MultiStaticSelect}, {@link MultiExternalSelect}, {@link MultiUsersSelect}, {@link MultiConversationsSelect},
 * {@link MultiChannelsSelect}.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/multi-select-menus-element Multi-select menu element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export type MultiSelect =
  | MultiUsersSelect
  | MultiStaticSelect
  | MultiConversationsSelect
  | MultiChannelsSelect
  | MultiExternalSelect;

/**
 * @description This select menu will populate its options with a list of Slack users visible to the current user in the
 * active workspace.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element#users_select Select menu of users reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface UsersSelect extends Actionable, Confirmable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `users_select`.
   */
  type: 'users_select';
  /**
   * @description The user ID of any valid user to be pre-selected when the menu loads.
   */
  initial_user?: string;
}

/**
 * @description This multi-select menu will populate its options with a list of Slack users visible to the current user
 * in the active workspace.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/multi-select-menu-element#users_multi_select Multi-select menu of users reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface MultiUsersSelect extends Actionable, Confirmable, Focusable, MaxItemsSelectable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `multi_users_select`.
   */
  type: 'multi_users_select';
  /**
   * @description An array of user IDs of any valid users to be pre-selected when the menu loads.
   */
  initial_users?: string[];
}

/**
 * @description This is the simplest form of select menu, with a static list of options passed in when defining the
 * element.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element#static_select Select menu of static options reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface StaticSelect extends Actionable, Confirmable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `static_select`.
   */
  type: 'static_select';
  // TODO: breaking change: use discriminative union and separate types for static select of options vs. option groups
  /**
   * @description A single option that exactly matches one of the options within `options` or `option_groups`.
   * This option will be selected when the menu initially loads.
   */
  initial_option?: PlainTextOption;
  // TODO: breaking change: use discriminative union and separate types for static select of options vs. option groups
  // so this is not always optional. Also in theory this should support mrkdown options too?
  /**
   * @description An array of {@link PlainTextOption}. Maximum number of options is 100. If `option_groups` is
   * specified, this field should not be.
   */
  options?: PlainTextOption[];
  // TODO: breaking change: use composition-objects.ts' `OptionGroup` - which allows both plaintext and mrkdown
  // options, whereas the below doesn't. Also use a discriminative union here to separate option vs. option groups
  // static menu.
  /**
   * @description An array of option group objects. Maximum number of option groups is 100. If `options` is specified,
   * this field should not be.
   */
  option_groups?: {
    label: PlainTextElement;
    options: PlainTextOption[];
  }[];
  /**
   * @description Whether the menu shows a search input that filters the options as the user types. Set to `true` for
   * long lists of options. If omitted, the menu shows a search input until Slack changes the default between
   * January 13 and 20, 2027, after which it opens a standard list of options without one. The Slack mobile apps don't
   * use this field.
   */
  show_search_input?: boolean;
}

/**
 * @description This is the simplest form of select menu, with a static list of options passed in when defining the
 * element.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/multi-select-menu-element#static_multi_select Multi-select menu of static options reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface MultiStaticSelect extends Actionable, Confirmable, Focusable, MaxItemsSelectable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `multi_static_select`.
   */
  type: 'multi_static_select';
  // TODO: breaking change: use discriminative union and separate types for static select of options vs. option groups
  /**
   * @description An array of option objects that exactly match one or more of the options within `options` or
   * `option_groups`. These options will be selected when the menu initially loads.
   */
  initial_options?: PlainTextOption[];
  // TODO: breaking change: use discriminative union and separate types for static select of options vs. option groups
  // so this is not always optional. Also in theory this should support mrkdown options too?
  /**
   * @description An array of {@link PlainTextOption}. Maximum number of options is 100. If `option_groups` is
   * specified, this field should not be.
   */
  options?: PlainTextOption[];
  // TODO: breaking change: use composition-objects.ts' `OptionGroup` - which allows both plaintext and mrkdown
  // options, whereas the below doesn't. Also use a discriminative union here to separate option vs. option groups
  // static menu.
  /**
   * @description An array of option group objects. Maximum number of option groups is 100. If `options` is specified,
   * this field should not be.
   */
  option_groups?: {
    label: PlainTextElement;
    options: PlainTextOption[];
  }[];
}

/**
 * @description This select menu will populate its options with a list of public and private channels, DMs, and MPIMs
 * visible to the current user in the active workspace.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element#conversations_select Select menu of conversations reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface ConversationsSelect extends Actionable, Confirmable, Focusable, Placeholdable, URLRespondable {
  /**
   * @description The type of element. In this case `type` is always `conversations_select`.
   */
  type: 'conversations_select';
  /**
   * @description The ID of any valid conversation to be pre-selected when the menu loads. If
   * `default_to_current_conversation` is also supplied, `initial_conversation` will take precedence.
   */
  initial_conversation?: string;
  /**
   * @description Pre-populates the select menu with the conversation that the user was viewing when they opened the
   * modal, if available. Default is `false`.
   */
  default_to_current_conversation?: boolean;
  /**
   * @description A filter object that reduces the list of available conversations using the specified criteria.
   */
  filter?: {
    // TODO: breaking change: replace with ConversationFilter object from composition-objects
    include?: ('im' | 'mpim' | 'private' | 'public')[];
    exclude_external_shared_channels?: boolean;
    exclude_bot_users?: boolean;
  };
}

// TODO: breaking change: maybe can use a discriminative union to differentiate between a multi-select convo element
// that uses `default_to_current_conversation` vs. `initial_conversation`?
/**
 * @description This multi-select menu will populate its options with a list of public and private channels, DMs, and
 * MPIMs visible to the current user in the active workspace.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/multi-select-menu-element#conversation_multi_select Multi-select menu of conversations reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface MultiConversationsSelect
  extends Actionable,
    Confirmable,
    Focusable,
    MaxItemsSelectable,
    Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `conversations_select`.
   */
  type: 'multi_conversations_select';
  // TODO: breaking change: change array type to formalize 'at least one element' requirement.
  /**
   * @description An array of one or more IDs of any valid conversations to be pre-selected when the menu loads. If
   * `default_to_current_conversation` is also supplied, `initial_conversation` will be ignored.
   */
  initial_conversations?: string[];
  /**
   * @description Pre-populates the select menu with the conversation that the user was viewing when they opened the
   * modal, if available. Default is `false`.
   */
  default_to_current_conversation?: boolean;
  /**
   * @description A filter object that reduces the list of available conversations using the specified criteria.
   */
  filter?: {
    // TODO: breaking change: replace with ConversationFilter object from composition-objects
    include?: ('im' | 'mpim' | 'private' | 'public')[];
    exclude_external_shared_channels?: boolean;
    exclude_bot_users?: boolean;
  };
}

/**
 * @description This select menu will populate its options with a list of public channels visible to the current user
 * in the active workspace.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element#channels_select Select menu of public channels reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface ChannelsSelect extends Actionable, Confirmable, Focusable, Placeholdable, URLRespondable {
  /**
   * @description The type of element. In this case `type` is always `channels_select`.
   */
  type: 'channels_select';
  /**
   * @description The ID of any valid public channel to be pre-selected when the menu loads.
   */
  initial_channel?: string;
}

/**
 * @description This multi-select menu will populate its options with a list of public channels visible to the current
 * user in the active workspace.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/multi-select-menu-element#channel_multi_select Multi-select menu of public channels reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface MultiChannelsSelect extends Actionable, Confirmable, Focusable, MaxItemsSelectable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `multi_channels_select`.
   */
  type: 'multi_channels_select';
  // TODO: breaking change: change type to enforce 'at least one' array restriction
  /**
   * @description An array of one or more IDs of any valid public channel to be pre-selected when the menu loads.
   */
  initial_channels?: string[];
}

/**
 * @description This select menu will load its options from an external data source, allowing for a dynamic list of
 * options.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element#external_select Select menu of external data source reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface ExternalSelect extends Actionable, Confirmable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `external_select`.
   */
  type: 'external_select';
  // TODO: breaking change: should be able to support both options and option groups, both mrkdwn and plaintext
  /**
   * @description A single option to be selected when the menu initially loads.
   */
  initial_option?: PlainTextOption;
  /**
   * @description When the typeahead field is used, a request will be sent on every character change. If you prefer
   * fewer requests or more fully ideated queries, use the `min_query_length` attribute to tell Slack the fewest number
   * of typed characters required before dispatch. The default value is `3`.
   */
  min_query_length?: number;
}

/**
 * @description This menu will load its options from an external data source, allowing for a dynamic list of options.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/multi-select-menu-element#external_multi_select Multi-select menu of external data source reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface MultiExternalSelect extends Actionable, Confirmable, Focusable, MaxItemsSelectable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `multi_external_select`.
   */
  type: 'multi_external_select';
  // TODO: breaking change: should be able to support both options and option groups, both mrkdwn and plaintext
  /**
   * @description An array of options to be selected when the menu initially loads.
   */
  initial_options?: PlainTextOption[];
  /**
   * @description When the typeahead field is used, a request will be sent on every character change. If you prefer
   * fewer requests or more fully ideated queries, use the `min_query_length` attribute to tell Slack the fewest number
   * of typed characters required before dispatch. The default value is `3`.
   */
  min_query_length?: number;
}

/*
 * End of select/multi-select menus
 */

/**
 * @description Allows user to enter a number into a single-line field. The number input element accepts both whole and
 * decimal numbers. For example, 0.25, 5.5, and -10 are all valid input values. Decimal numbers are only allowed when
 * `is_decimal_allowed` is equal to `true`.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/number-input-element Number input element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface NumberInput extends Actionable, Dispatchable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `number_input`.
   */
  type: 'number_input';
  /**
   * @description Decimal numbers are allowed if this property is `true`, set the value to `false` otherwise.
   */
  is_decimal_allowed: boolean;
  /**
   * @description The initial value in the input when it is loaded.
   */
  initial_value?: string;
  /**
   * @description The minimum value, cannot be greater than `max_value`.
   */
  min_value?: string;
  /**
   * @description The maximum value, cannot be less than `min_value`.
   */
  max_value?: string;
}

/**
 * @description Allows users to press a button to view a list of options.
 * Unlike the select menu, there is no typeahead field, and the button always appears with an ellipsis ('…') rather
 * than customizable text. As such, it is usually used if you want a more compact layout than a select menu, or to
 * supply a list of less visually important actions after a row of buttons. You can also specify simple URL links as
 * overflow menu options, instead of actions.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/overflow-menu-element Overflow menu element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface Overflow extends Actionable, Confirmable {
  /**
   * @description The type of element. In this case `type` is always `number_input`.
   */
  type: 'overflow';
  // TODO: breaking change: this should support mrkdown options too?
  /**
   * @description An array of up to 5 {@link PlainTextOption} to display in the menu.
   */
  options: PlainTextOption[];
}

/**
 * @description Allows users to enter freeform text data into a single-line or multi-line field.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/plain-text-input-element Plain-text input element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface PlainTextInput extends Actionable, Dispatchable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `plain_text_input`.
   */
  type: 'plain_text_input';
  /**
   * @description The initial value in the plain-text input when it is loaded.
   */
  initial_value?: string;
  /**
   * @description Indicates whether the input will be a single line (`false`) or a larger textarea (`true`).
   * Defaults to `false`.
   */
  multiline?: boolean;
  /**
   * @description The minimum length of input that the user must provide. If the user provides less, they will receive
   * an error. Maximum value is 3000.
   */
  min_length?: number;
  /**
   * @description The maximum length of input that the user can provide. If the user provides more,
   * they will receive an error.
   */
  max_length?: number;
}

/**
 * @description Allows users to choose one item from a list of possible options.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/radio-button-group-element Radio button group element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface RadioButtons extends Actionable, Confirmable, Focusable {
  /**
   * @description The type of element. In this case `type` is always `radio_buttons`.
   */
  type: 'radio_buttons';
  /**
   * @description An {@link Option} object that exactly matches one of the options within `options`. This option will
   * be selected when the radio button group initially loads.
   */
  initial_option?: Option;
  /**
   * @description An array of {@link Option} objects. A maximum of 10 options are allowed.
   */
  options: Option[];
}

/**
 * @description Allows users to choose a time from a rich dropdown UI. On desktop clients, this time picker will take
 * the form of a dropdown list with free-text entry for precise choices. On mobile clients, the time picker will use
 * native time picker UIs.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/time-picker-element Time picker element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface Timepicker extends Actionable, Confirmable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `timepicker`.
   */
  type: 'timepicker';
  /**
   * @description The initial time that is selected when the element is loaded. This should be in the format `HH:mm`,
   * where `HH` is the 24-hour format of an hour (00 to 23) and `mm` is minutes with leading zeros (00 to 59),
   * for example 22:25 for 10:25pm.
   */
  initial_time?: string;
  /**
   * @description A string in the IANA format, e.g. 'America/Chicago'. The timezone is displayed to end users as hint
   * text underneath the time picker. It is also passed to the app upon certain interactions, such as view_submission.
   */
  timezone?: string;
}

/**
 * @description Allows user to enter a URL into a single-line field.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/url-input-element URL input element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface URLInput extends Actionable, Dispatchable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `url_text_input`.
   */
  type: 'url_text_input';
  /**
   * @description The initial value in the URL input when it is loaded.
   */
  initial_value?: string;
}

/**
 *  @description A URL source element that displays a URL source for referencing within a task card block.
 *  @see {@link https://docs.slack.dev/reference/block-kit/block-elements/url-source-element}
 */

export interface URLSourceElement {
  /**
   * @description The type of element. In this case `type` is always `url`.
   */
  type: 'url';

  /**
   * @description The URL type source.
   */
  url: string;

  /**
   * @description Display text for the URL.
   */
  text: string;
}

/**
 * @description Allows users to run a {@link https://docs.slack.dev/tools/deno-slack-sdk/guides/creating-link-triggers/#workflow_buttons link trigger} with customizable inputs.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/workflow-button-element Workflow button element reference}.
 */
export interface WorkflowButton extends Actionable, Confirmable {
  /**
   * @description The type of element. In this case `type` is always `workflow_button`.
   */
  type: 'workflow_button';
  /**
   * @description A {@link PlainTextElement} that defines the button's text. `text` may truncate with ~30 characters.
   * Maximum length for the `text` in this field is 75 characters.
   */
  text: PlainTextElement;
  /**
   * @description A workflow object that contains details about the workflow that will run when the button is clicked.
   */
  workflow: {
    /**
     * @description Properties of the {@link https://docs.slack.dev/tools/deno-slack-sdk/guides/creating-link-triggers/#workflow_buttons link trigger}
     * that will be invoked via this button.
     */
    trigger: {
      /**
       * @description The trigger URL of the {@link https://docs.slack.dev/tools/deno-slack-sdk/guides/creating-link-triggers/#workflow_buttons link trigger}
       */
      url: string;
      /**
       * @description List of customizable input parameters and their values. Should match input parameters specified on
       * the provided trigger.
       */
      customizable_input_parameters?: {
        /**
         * @description Name of the customizable input, which should be the name of a workflow input parameter for the
         * matching workflow of the link trigger.
         */
        name: string;
        /**
         * @description The value of the customizable input parameter. The type of the value is expected to match the
         * specified type for the matching workflow input parameter.
         */
        value: string;
      }[];
    };
  };
  /**
   * @description Decorates buttons with alternative visual color schemes. Use this option with restraint.
   * `primary` gives buttons a green outline and text, ideal for affirmation or confirmation actions. `primary` should
   * only be used for one button within a set.
   * `danger` gives buttons a red outline and text, and should be used when the action is destructive. Use `danger` even
   * more sparingly than primary.
   * If you don't include this field, the default button style will be used.
   */
  style?: ColorScheme;
  /**
   * @description A label for longer descriptive text about a button element. This label will be read out by screen
   * readers instead of the button `text` object. Maximum length for this field is 75 characters.
   */
  accessibility_label?: string;
}

/**
 * @description Renders as a rich app attachment or entity reference.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/attachment-mention-element Attachment mention element reference}.
 */
export interface RichTextAttachmentMention extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "attachment_mention".
   */
  type: 'attachment_mention';
  /**
   * @description The URL of the app attachment or entity to reference.
   */
  url: string;
  /**
   * @description Fallback text if attachment not found.
   */
  text?: string;
  /**
   * @description The app ID that produced the unfurl. Used to fetch the app's profile for use in rendering.
   */
  app_id?: string;
  /**
   * @description The Work Object entity ID when the attachment is a Work Object.
   */
  entity_id?: string;
  /**
   * @description An optional override of the icon URL. This will typically be used for adding the Work Object product
   * icon, which can be different from the app's icon.
   */
  icon_url?: string;
  /**
   * @description The encoded channel ID where this attachment lives.
   */
  channel_id?: string;
  /**
   * @description The encoded message timestamp where this attachment lives.
   */
  ts?: string;
  /**
   * @description Whether the work object supports full size preview.
   */
  full_size_preview_enabled?: boolean;
  /**
   * @description An optional icon name identifier for the attachment (e.g., sf-account, sf-record, sf-list for
   * Salesforce attachments).
   */
  icon_name?: string;
  /**
   * @description An optional type identifier for the referenced object (e.g., list_view, record for Salesforce
   * attachments).
   */
  reference_object_type?: string;
  /**
   * @description The product name for the Work Object (e.g., Google Docs, Google Sheets). Used to determine
   * per-product click behavior preferences when the attachment is not available.
   */
  product_name?: string;
}

/**
 * @description A broadcast mention element for use in a rich text message.
 */
export interface RichTextBroadcastMention extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `broadcast`.
   */
  type: 'broadcast';
  /**
   * @description The range of the broadcast; can be one of `here`, `channel` and `everyone`.
   */
  range: 'here' | 'channel' | 'everyone';
}

/**
 * @description Renders as a link to a canvas.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/canvas-element Canvas element reference}.
 */
export interface RichTextCanvas extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "canvas".
   */
  type: 'canvas';
  /**
   * @description The ID of the canvas to link to.
   */
  file_id: string;
  /**
   * @description What the canvas is labeled.
   */
  label?: string;
  /**
   * @description Whether the title should be hidden.
   */
  hide_title?: boolean;
  /**
   * @description The section ID.
   */
  section_id?: string;
  /**
   * @description Title of the canvas.
   */
  text?: string;
  /**
   * @description URL of the canvas.
   */
  url?: string;
  /**
   * @description True when this canvas element was inserted as a skill invocation.
   */
  is_skill_invocation?: boolean;
}

/**
 * @description Renders as an inline preview of a message inside a canvas message.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/canvas-message-unfurl-element Canvas message unfurl element reference}.
 */
export interface RichTextCanvasMessageUnfurl extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "canvas_message_unfurl".
   */
  type: 'canvas_message_unfurl';
  /**
   * @description The timestamp of the root message.
   */
  root_message_ts: string;
  /**
   * @description The channel the root message was posted in.
   */
  root_message_channel: string;
}

/**
 * @description Renders as a user mention in canvas content.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/canvas-user-mention-element Canvas user mention element reference}.
 */
export interface RichTextCanvasUserMention extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "canvas_user_mention".
   */
  type: 'canvas_user_mention';
  /**
   * @description The ID of the user to mention within canvas content.
   */
  user_id: string;
  /**
   * @description The ID of the thread.
   */
  thread_id?: string;
}

/**
 * @description Renders as an AI citation (file, external, web, message, or memory).
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/citation-element Citation element reference}.
 */
export interface RichTextCitation extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "citation".
   */
  type: 'citation';
  /**
   * @description The URL of the cited source.
   */
  url: string;
  /**
   * @description The display text for the citation.
   */
  text: string;
  /**
   * @description The index of the citation.
   */
  index?: number;
  /**
   * @description Details about the cited source. This can be a `file`, `external`, `web`, `message`, or `memory`
   * object.
   */
  details: RichTextCitationDetails;
  /**
   * @description Indicates whether the citation was generated by the LLM itself.
   */
  from_llm?: boolean;
  /**
   * @description Indicates whether the citation is a Slack URL.
   */
  is_slack_url?: boolean;
}

/**
 * @description Details about the cited source of a {@link RichTextCitation}: a `file`, `external`, `web`, `message`,
 * or `memory` object.
 */
export type RichTextCitationDetails =
  | RichTextCitationExternalDetails
  | RichTextCitationFileDetails
  | RichTextCitationMemoryDetails
  | RichTextCitationMessageDetails
  | RichTextCitationWebDetails;

/**
 * @description Details about a cited external app for a {@link RichTextCitation}.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/citation-element Citation element reference}.
 */
interface RichTextCitationExternalDetails {
  /**
   * @description The type of citation; in this case, "external".
   */
  citation_type: 'external';
  /**
   * @description The name of the cited app.
   */
  app_name: string;
  /**
   * @description The icon URL of the cited app.
   */
  app_icon_url: string;
}

/**
 * @description Details about a cited file for a {@link RichTextCitation}.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/citation-element Citation element reference}.
 */
interface RichTextCitationFileDetails {
  /**
   * @description The type of citation; in this case, "file".
   */
  citation_type: 'file';
  /**
   * @description A descriptor of the cited file.
   */
  descriptor?: string;
  /**
   * @description The ID of the cited file.
   */
  file_id: string;
}

/**
 * @description Details about a cited memory for a {@link RichTextCitation}.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/citation-element Citation element reference}.
 */
interface RichTextCitationMemoryDetails {
  /**
   * @description The type of citation; in this case, "memory".
   */
  citation_type: 'memory';
  /**
   * @description The ID of the cited memory.
   */
  memory_id: string;
}

/**
 * @description Details about a cited message for a {@link RichTextCitation}.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/citation-element Citation element reference}.
 */
interface RichTextCitationMessageDetails {
  /**
   * @description The type of citation; in this case, "message".
   */
  citation_type: 'message';
  /**
   * @description The encoded channel ID of the cited message.
   */
  channel: string;
  /**
   * @description The timestamp of the cited message.
   */
  message_ts: string;
}

/**
 * @description Details about a cited web page for a {@link RichTextCitation}.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/citation-element Citation element reference}.
 */
interface RichTextCitationWebDetails {
  /**
   * @description The type of citation; in this case, "web".
   */
  citation_type: 'web';
  /**
   * @description The display name of the cited web page.
   */
  display_name: string;
  /**
   * @description The title of the cited web page.
   */
  title?: string;
  /**
   * @description A snippet from the cited web page.
   */
  snippet?: string;
}

/**
 * @description A hex color element for use in a rich text message.
 */
export interface RichTextColor extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `color`.
   */
  type: 'color';
  /**
   * @description The hex value for the color.
   */
  value: string;
}

/**
 * @description A channel mention element for use in a rich text message.
 */
export interface RichTextChannelMention extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `channel`.
   */
  type: 'channel';
  /**
   * @description The encoded channel ID, e.g. C1234ABCD.
   */
  channel_id: string;
}

/**
 * @description A date element for use in a rich text message.
 */
export interface RichTextDate extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `date`.
   */
  type: 'date';
  /**
   * @description A UNIX timestamp for the date to be displayed in seconds.
   */
  timestamp: number;
  /**
   * @description A template string containing curly-brace-enclosed tokens to substitute your provided `timestamp`
   * in a particularly-formatted way. For example: `Posted at {date_long}`. The available date formatting tokens are:
   * - `{day_divider_pretty}`: Shows `today`, `yesterday` or `tomorrow` if applicable. Otherwise, if the date is in
   *   current year, uses the `{date_long}` format without the year. Otherwise, falls back to using the `{date_long}`
   *   format.
   * - `{date_num}`: Shows date as YYYY-MM-DD.
   * - `{date_slash}`: Shows date as DD/MM/YYYY (subject to locale preferences).
   * - `{date_long}`: Shows date as a long-form sentence including day-of-week, e.g. `Monday, December 23rd, 2013`.
   * - `{date_long_full}`: Shows date as a long-form sentence without day-of-week, e.g. `August 9, 2020`.
   * - `{date_long_pretty}`: Shows `yesterday`, `today` or `tomorrow`, otherwise uses the `{date_long}` format.
   * - `{date}`: Same as `{date_long_full}` but without the year.
   * - `{date_pretty}`: Shows `today`, `yesterday` or `tomorrow` if applicable, otherwise uses the `{date}` format.
   * - `{date_short}`: Shows date using short month names without day-of-week, e.g. `Aug 9, 2020`.
   * - `{date_short_pretty}`: Shows `today`, `yesterday` or `tomorrow` if applicable, otherwise uses the `{date_short}`
   *   format.
   * - `{time}`: Depending on user preferences, shows just the time-of-day portion of the timestamp using either 12 or
   *   24 hour clock formats, e.g. `2:34 PM` or `14:34`.
   * - `{time_secs}`: Depending on user preferences, shows just the time-of-day portion of the timestamp using either 12
   *   or 24 hour clock formats, including seconds, e.g. `2:34:56 PM` or `14:34:56`.
   * - `{ago}`: A human-readable period of time, e.g. `3 minutes ago`, `4 hours ago`, `2 days ago`.
   * TODO: test/document `{member_local_time}`, `{status_expiration}` and `{calendar_header}`
   */
  format: string;
  /**
   * @description URL to link the entire `format` string to.
   */
  url?: string;
  /**
   * @description Text to display in place of the date should parsing, formatting or displaying fails.
   */
  fallback?: string;
}

/**
 * @description An emoji element for use in a rich text message.
 */
export interface RichTextEmoji extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `emoji`.
   */
  type: 'emoji';
  /**
   * @description Name of emoji, without colons or skin tones, e.g. `wave`
   */
  name: string;
  /**
   * @description Lowercase hexadecimal Unicode representation of a standard emoji (not for use with custom emoji).
   */
  unicode?: string;
  /**
   * @description URL of emoji asset. Only used when sharing custom emoji across workspaces.
   */
  url?: string;
}

/**
 * @description Renders as a link to a Slack file.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/file-element File element reference}.
 */
export interface RichTextFile extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "file".
   */
  type: 'file';
  /**
   * @description The ID of the file to link to.
   */
  file_id: string;
  /**
   * @description Title of the file.
   */
  text?: string;
  /**
   * @description URL of the file.
   */
  url?: string;
  /**
   * @description Indicates whether this file element was inserted as a skill invocation.
   */
  is_skill_invocation?: boolean;
}

/**
 * @description A link element for use in a rich text message.
 */
export interface RichTextLink extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `link`.
   */
  type: 'link';
  /**
   * @description The text to link.
   */
  text?: string;
  /**
   * @description TODO: ?
   */
  unsafe?: boolean;
  /**
   * @description URL to link to.
   */
  url: string;
}

/**
 * @description Renders as a link to a Slack list record.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/list-record-element List record element reference}.
 */
export interface RichTextListRecord extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "list_record".
   */
  type: 'list_record';
  /**
   * @description The ID of the Slack list record to link to.
   */
  file_id: string;
  /**
   * @description The record ID.
   */
  record_id?: string;
  /**
   * @description View ID of the list record.
   */
  view_id?: string;
  /**
   * @description Title of the list record.
   */
  text?: string;
  /**
   * @description URL of the list record.
   */
  url?: string;
}

/**
 * @description Renders as a link to a Slack message.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/message-mention-element Message mention element reference}.
 */
export interface RichTextMessageMention extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "message_mention".
   */
  type: 'message_mention';
  /**
   * @description The ID of the channel containing the message.
   */
  channel_id: string;
  /**
   * @description The timestamp of the message to link to.
   */
  message_ts: string;
  /**
   * @description ID of the author of the message.
   */
  author_id?: string;
  /**
   * @description Timestamp of when the message mention occurred.
   */
  thread_ts?: string;
  /**
   * @description Text representing the message.
   */
  text?: string;
  /**
   * @description URL of the message.
   */
  url?: string;
}

/**
 * @description Renders as a Salesforce data field reference.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/salesforce-data-field-element Salesforce data field element reference}.
 */
export interface RichTextSalesforceDataField extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "salesforce_data_field".
   */
  type: 'salesforce_data_field';
  /**
   * @description The ID of the Salesforce record to reference.
   */
  salesforce_record_id: string;
  /**
   * @description The Salesforce field label.
   */
  salesforce_field_label?: string;
  /**
   * @description The Salesforce field API name.
   */
  salesforce_field_api_name?: string;
  /**
   * @description When true, display the field label before the field value.
   */
  salesforce_include_field_label?: boolean;
}

/**
 * @description Renders as a colored tag or pill.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/tag-element Tag element reference}.
 */
export interface RichTextTag extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "tag".
   */
  type: 'tag';
  /**
   * @description The text displayed in the tag.
   */
  text: string;
  /**
   * @description The color of the tag. The options for this value are: "gray", "brown", "purple", "indigo", "blue",
   * "green", "yellow", "orange", "red".
   */
  color?: RichTextTagColor;
}

/**
 * @description The color of a {@link RichTextTag}.
 */
export type RichTextTagColor = 'blue' | 'brown' | 'gray' | 'green' | 'indigo' | 'orange' | 'purple' | 'red' | 'yellow';

/**
 * @description A workspace or team mention element for use in a rich text message.
 */
export interface RichTextTeamMention extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `team`.
   */
  type: 'team';
  /**
   * @description The encoded team ID, e.g. T1234ABCD.
   */
  team_id: string;
}

/**
 * @description A generic text element for use in a rich text message.
 */
export interface RichTextText extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `text`.
   */
  type: 'text';
  /**
   * @description The text to render.
   */
  text: string;
}

/**
 * @description A user mention element for use in a rich text message.
 */
export interface RichTextUserMention extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `user`.
   */
  type: 'user';
  /**
   * @description The encoded user ID, e.g. U1234ABCD.
   */
  user_id: string;
}

/**
 * @description A usergroup mention element for use in a rich text message.
 */
export interface RichTextUsergroupMention extends RichTextStyleable {
  /**
   * @description The type of element. In this case `type` is always `usergroup`.
   */
  type: 'usergroup';
  /**
   * @description The encoded usergroup ID, e.g. S1234ABCD.
   */
  usergroup_id: string;
}

/**
 * @description Renders as a Work Object reference.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/work-object-mention-element Work object mention element reference}.
 */
export interface RichTextWorkObjectMention extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "work_object_mention".
   */
  type: 'work_object_mention';
  /**
   * @description The ID of the Work Object entity.
   */
  entity_id: string;
  /**
   * @description The ID of the app associated with the Work Object.
   */
  app_id: string;
  /**
   * @description The display text for the Work Object reference.
   */
  text: string;
  /**
   * @description The URL of the Work Object.
   */
  url: string;
  /**
   * @description Optional product icon URL for the Work Object.
   */
  icon_url?: string;
  /**
   * @description Whether the Work Object supports full size preview.
   */
  full_size_preview_enabled?: boolean;
  /**
   * @description The product name for the Work Object. Used to determine per-product click behavior preferences.
   */
  product_name?: string;
}

/**
 * @description Renders as a link to a workflow.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/workflow-mention-element Workflow mention element reference}.
 */
export interface RichTextWorkflowMention extends RichTextStyleable {
  /**
   * @description The type of object; in this case, "workflow_mention".
   */
  type: 'workflow_mention';
  /**
   * @description The ID of the workflow to link to.
   */
  workflow_id: string;
  /**
   * @description The ID of the function trigger for the workflow.
   */
  function_trigger_id: string;
  /**
   * @description The display text for the workflow link.
   */
  text: string;
  /**
   * @description URL of the workflow.
   */
  url?: string;
  /**
   * @description The encoded channel ID where this workflow mention lives.
   */
  channel_id?: string;
  /**
   * @description The encoded message timestamp where this workflow mention lives.
   */
  ts?: string;
}

/**
 * @description Union of rich text sub-elements for use within rich text blocks.
 */
export type RichTextElement =
  | RichTextAttachmentMention
  | RichTextBroadcastMention
  | RichTextCanvas
  | RichTextCanvasMessageUnfurl
  | RichTextCanvasUserMention
  | RichTextCitation
  | RichTextColor
  | RichTextChannelMention
  | RichTextDate
  | RichTextEmoji
  | RichTextFile
  | RichTextLink
  | RichTextListRecord
  | RichTextMessageMention
  | RichTextSalesforceDataField
  | RichTextTag
  | RichTextTeamMention
  | RichTextText
  | RichTextUserMention
  | RichTextUsergroupMention
  | RichTextWorkObjectMention
  | RichTextWorkflowMention;

/**
 * @description A section block within a rich text field.
 */
export interface RichTextSection {
  /**
   * @description The type of element. In this case `type` is always `rich_text_section`.
   */
  type: 'rich_text_section';
  elements: RichTextElement[];
}

/**
 * @description A list block within a rich text field.
 */
export interface RichTextList extends RichTextBorderable {
  /**
   * @description The type of element. In this case `type` is always `rich_text_list`.
   */
  type: 'rich_text_list';
  /**
   * @description An array of {@link RichTextSection} elements comprising each list item.
   */
  elements: RichTextSection[];
  /**
   * @description The type of list. Can be either `bullet` (the list points are all rendered the same way) or `ordered`
   * (the list points increase numerically from 1).
   */
  style: 'bullet' | 'ordered';
  /**
   * @description The style of the list points. Can be a number from `0` (default) to `8`. Yields a different character
   * or characters rendered as the list points. Also affected by the `style` property.
   */
  indent?: number;
}

/**
 * @description A quote block within a rich text field.
 */
export interface RichTextQuote extends RichTextBorderable {
  /**
   * @description The type of element. In this case `type` is always `rich_text_quote`.
   */
  type: 'rich_text_quote';
  /**
   * @description An array of {@link RichTextElement} comprising the quote block.
   */
  elements: RichTextElement[];
}

/**
 * @description A block of preformatted text within a rich text field.
 */
export interface RichTextPreformatted extends RichTextBorderable {
  /**
   * @description The type of element. In this case `type` is always `rich_text_preformatted`.
   */
  type: 'rich_text_preformatted';
  /**
   * @description An array of either {@link RichTextLink} or {@link RichTextText} comprising the preformatted text.
   */
  elements: (RichTextText | RichTextLink)[];
  /**
   * @description The language of the code block, used for syntax highlighting (e.g., `"python"`, `"javascript"`,
   * `"json"`).
   */
  language?: string;
}

/**
 * @description A rich text input creates a composer/WYSIWYG editor for entering formatted text, offering nearly the
 * same experience you have writing messages in Slack.
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/rich-text-input-element Rich-text input element reference}.
 * @see {@link https://docs.slack.dev/interactivity/handling-user-interaction This is an interactive component - see our guide to enabling interactivity}.
 */
export interface RichTextInput extends Actionable, Dispatchable, Focusable, Placeholdable {
  /**
   * @description The type of element. In this case `type` is always `rich_text_input`.
   */
  type: 'rich_text_input';
  /**
   * @description Initial contents of the input when it is loaded.
   */
  initial_value?: RichTextBlock;
  /**
   * @description The minimum number of lines of text shown in the input. Must be between 1 and 100.
   */
  min_lines?: number;
  /**
   * @description The maximum number of lines of text shown in the input before it scrolls. Must be between 1 and 100.
   * Defaults to `8` when not specified.
   */
  max_lines?: number;
}
