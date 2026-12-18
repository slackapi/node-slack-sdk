export interface Manifest extends Record<string, unknown> {
  /** @description A group of settings that describe the manifest. */
  _metadata?: ManifestMetadata;
  /** @description An object containing information to be listed in the Slack Marketplace. */
  app_directory?: ManifestAppDirectory;
  /**
   * @description A group of settings that describe parts of an app's appearance within Slack. If you're distributing
   * the app via the Slack Marketplace, read our {@link https://docs.slack.dev/slack-marketplace/slack-marketplace-app-guidelines-and-requirements listing guidelines} to pick the best values for these settings.
   */
  display_information: ManifestDisplayInformation;
  /** @description A group of settings corresponding to the Features section of the app config pages. */
  features?: ManifestFeatures;
  /** @description A group of settings describing OAuth configuration for the app. */
  oauth_config?: ManifestOAuthConfig;
  /** @description A group of settings corresponding to the **Settings** section of an app's configuration pages. */
  settings?: ManifestSettings;
  /** @description A group of settings corresponding to Custom Functions bundled in your application. */
  functions?: Record<string, ManifestFunction>;
  /** @description Declares the datastores used by the app. Max 10. */
  datastores?: Record<string, ManifestDatastore>;
  /**
   * @description An array of accepted egress domains for an app with `function_runtime` = `slack`. Each string item
   * must follow the pattern `^(?![\.\-])([-a-zA-Z0-9\.])+([a-zA-Z0-9])$` and has a maximum length of 100 characters.
   * Max 100 items.
   */
  outgoing_domains?: string[];
  /** @description Declares the OAuth configuration used by the app. Contains a single `oauth2` object. */
  external_auth_providers?: ManifestExternalAuthProviders;
  /** @description Compliance certifications for GovSlack. */
  compliance?: ManifestCompliance;
  /**
   * @description Declares the {@link https://docs.slack.dev/ai/slack-mcp-server/developing MCP servers} used by the app,
   * keyed by a server key of 1 to 25 characters. A server key can contain only letters, digits, spaces, underscores
   * (`_`), and hyphens (`-`), so a key such as `foo.bar` is rejected. Maximum of 30 servers.
   */
  mcp_servers?: Record<string, ManifestMCPServer>;
  // TODO: future additions: workflows
}

interface ManifestMetadata {
  /**
   * @description An integer that specifies the major version of the manifest schema to target.
   * Only `1` and `2` are supported. Defaults to `1`.
   */
  major_version?: number;
  /** @description An integer that specifies the minor version of the manifest schema to target. */
  minor_version?: number;
}

interface ManifestAppDirectory {
  /**
   * @description An array of strings. A maximum of 3 categories can be included in this array, and each category has
   * a maximum length of 255 characters.
   */
  app_directory_categories?: string[];
  /** @description Boolean value if the app should use direct install. */
  use_direct_install?: boolean;
  /**
   * @description A string URL of the install page, following the pattern ^https?:\/\/. Maximum length is 255
   * characters.
   */
  direct_install_url?: string;
  /**
   * @description A string URL of the installation landing page, following the pattern ^https?:\/\/. Maximum length is
   * 255 characters.
   */
  installation_landing_page: string;
  /** @description A link to your app's privacy policy. Maximum length is 500 characters. */
  privacy_policy_url: string;
  /** @description A link to your app's support URL. Maximum length is 350 characters. */
  support_url: string;
  /** @description An email address to contact your app's support. Maximum length is 100 characters. */
  support_email: string;
  /**
   * @description An array of strings representing the languages supported by the app. Must include between 1 and 50
   * languages, and each language has a maximum length of 50 characters.
   */
  supported_languages: string[];
  /** @description A string of pricing information. Maximum length is 30 characters. */
  pricing: string;
}

interface ManifestDisplayInformation {
  /** @description A string of the name of the app. Maximum length is 35 characters. */
  name: string;
  /**
   * @description A string with a short description of the app for display to users. Maximum length is 140 characters.
   */
  description?: string;
  /** @description A string with a longer version of the description of the app. Maximum length is 4000 characters. */
  long_description?: string;
  /**
   * @description A string containing a hex color value (including the hex sign) that specifies the background color
   * used on hovercards that display information about your app. Can be 3-digit (`#000`) or 6-digit (`#000000`) hex
   * values. Once an app has set a background color value, it cannot be removed, only updated.
   */
  background_color?: string;
}

interface ManifestFeatures {
  /**
   * @description A subgroup of settings that describe {@link https://docs.slack.dev/ai/developing-ai-apps agent} configuration.
   * @see {@link https://docs.slack.dev/ai/developing-ai-apps Developing AI apps}.
   */
  agent_view?: ManifestAgentView;
  /**
   * @description A subgroup of settings that describe {@link https://docs.slack.dev/surfaces/app-home App Home} configuration.
   * @see {@link https://docs.slack.dev/surfaces/app-home App Home}.
   */
  app_home?: ManifestAppHome;
  /**
   * @description A subgroup of settings that describe {@link https://docs.slack.dev/ai/developing-ai-apps assistant} configuration.
   * @see {@link https://docs.slack.dev/ai/developing-ai-apps Developing AI apps}.
   */
  assistant_view?: ManifestAssistantView;
  /**
   * @description A subgroup of settings that describe {@link https://docs.slack.dev/legacy/legacy-bot-users bot user} configuration.
   * @see {@link https://docs.slack.dev/legacy/legacy-bot-users Legacy bots}.
   */
  bot_user?: ManifestBotUser;
  /**
   * @description A subgroup of settings that describe {@link https://docs.slack.dev/ai/slack-code code channels}
   * configuration.
   * @see {@link https://docs.slack.dev/ai/slack-code#enabling-code-channels Enabling code channels}.
   */
  code_channels?: ManifestCodeChannels;
  /** @description A subgroup of settings that describe rich previews configuration. */
  rich_previews?: ManifestRichPreviews;
  /**
   * @description A subgroup of settings that describe {@link https://docs.slack.dev/enterprise-search enterprise search}
   * configuration.
   */
  search?: ManifestSearch;
  /**
   * @description An array of settings groups that describe {@link https://docs.slack.dev/interactivity/implementing-shortcuts shortcuts}
   * configuration. A maximum of 10 shortcuts can be included in this array.
   * @see {@link https://docs.slack.dev/interactivity/implementing-shortcuts Shortcuts}.
   */
  shortcuts?: ManifestShortcut[];
  /**
   * @description An array of settings groups that describe {@link https://docs.slack.dev/interactivity/implementing-slash-commands slash commands}
   * configuration. A maximum of 50 slash commands can be included in this array.
   * @see {@link https://docs.slack.dev/interactivity/implementing-slash-commands Slash Commands}.
   */
  slash_commands?: ManifestSlashCommand[];
  /**
   * @description An array of strings containing valid unfurl domains to register. A maximum of 5 unfurl domains can be
   * included in this array.
   * @see {@link https://docs.slack.dev/messaging/unfurling-links-in-messages Link unfurling: configuring domains}.
   */
  unfurl_domains?: string[];
  /**
   * @description A subgroup of settings that describe {@link https://docs.slack.dev/authentication/standardized-auth standardized app authentication}
   * configuration.
   */
  user_connections?: ManifestUserConnections;
}

interface ManifestAgentView {
  /**
   * @description A description specific to the agent, used to communicate to end users what agent functionality the
   * app provides. Maximum length is 300 characters.
   */
  agent_description?: string;
  /**
   * @description An array of pre-written prompts designed to guide users when interacting with the agent. A maximum of
   * 4 suggested prompts can be included in this array.
   */
  suggested_prompts?: ManifestSuggestedPrompt[];
  /** @description Quick actions surfaced in the agent UI. */
  actions?: ManifestAgentAction[];
}

interface ManifestAssistantView {
  /** @description A string that describes the app assistant. */
  assistant_description: string;
  /**
   * @description An array of pre-written prompts designed to guide users when interacting with the app assistant.
   */
  suggested_prompts?: ManifestSuggestedPrompt[];
  /** @description An array of action objects available in the assistant container. */
  actions?: ManifestAgentAction[];
}

interface ManifestSuggestedPrompt {
  /** @description The prompt title. */
  title: string;
  /** @description The prompt content. */
  message: string;
}

interface ManifestAgentAction {
  /** @description The action name. */
  name: string;
  /** @description A short description of what the action does. */
  description: string;
}

interface ManifestAppHome {
  /**
   * @description A boolean that specifies whether or not the {@link https://docs.slack.dev/surfaces/app-home#tasks-tab Tasks tab}
   * is enabled for all installs of your agent. The Tasks tab requires the
   * {@link https://docs.slack.dev/ai/migrating-to-agent-messaging Agent messaging experience}. The Tasks tab is on by
   * default, and is only turned off if explicitly set to `false`.
   * @see {@link https://docs.slack.dev/surfaces/app-home#tasks-tab Tasks tab}.
   */
  agent_tasks_enabled?: boolean;
  /**
   * @description A boolean that specifies whether or not the {@link https://docs.slack.dev/surfaces/app-home#home-tab Home tab} is enabled.
   * @see {@link https://docs.slack.dev/surfaces/app-home#home-tab Home tab}.
   */
  home_tab_enabled?: boolean;
  /**
   * @description A boolean that specifies whether or not the Messages tab in your App Home is enabled.
   * @see {@link https://docs.slack.dev/surfaces/app-home#messages-tab Message tab}.
   */
  messages_tab_enabled?: boolean;
  /**
   * @description A boolean that specifies whether or not the users can send messages to your app in the
   * {@link https://docs.slack.dev/surfaces/app-home#messages-tab Messages tab}
   * of your App Home.
   * @see {@link https://docs.slack.dev/surfaces/app-home#messages-tab Messages tab}.
   */
  messages_tab_read_only_enabled?: boolean;
}

interface ManifestBotUser {
  /**
   * @description A string containing the display name of the bot user. Maximum length is 80 characters.
   * Allowed characters: `a-z`, `0-9`, `-`, `_`, and `.`.
   */
  display_name: string;
  /** @description A boolean that specifies whether or not the bot user will always appear to be online. */
  always_online?: boolean;
}

interface ManifestCodeChannels {
  /** @description A boolean that specifies whether or not code channels are enabled for the app. */
  enabled?: boolean;
  /**
   * @description A string containing the `https` URL where Slack delivers invocations of your agent's
   * {@link https://docs.slack.dev/ai/slack-code/agent-slash-commands runtime-registered slash commands}. Not needed for
   * Socket Mode or hosted apps. Maximum length is 3000 characters.
   * @see {@link https://docs.slack.dev/ai/slack-code/agent-slash-commands Agent slash commands}.
   */
  slash_command_url?: string;
  /**
   * @description A boolean that specifies whether or not Slack skips showing the user an ephemeral prompt when they
   * mention your app. When `true`, your app receives `app_mention` events directly and decides whether to reply in
   * place or create a code channel. Defaults to `true`.
   */
  suppress_mention_ephemeral?: boolean;
}

interface ManifestRichPreviews {
  /** @description Whether or not Work Object embeds render with the allow-same-origin sandbox token. */
  allow_same_origin?: boolean;
  /**
   * @description Domains allowed for Work Object embeds. A maximum of 20 domains can be included in this array, and
   * each domain has a maximum length of 255 characters.
   */
  domain_allowlist?: string[];
  /** @description An array of strings containing entity types for rich previews. */
  entity_types?: string[];
  /** @description A boolean that specifies whether or not rich previews are enabled. */
  is_active?: boolean;
  slug?: ManifestRichPreviewsSlug;
}

interface ManifestRichPreviewsSlug {
  /** @description Whether or not a task’s slug leaves out its display ID. */
  hide_display_id?: boolean;
}

interface ManifestSearch {
  /** @description A string containing the `callback_id` of the function used to provide filters for search. */
  search_filters_function_callback_id?: string;
  /** @description A string containing the `callback_id` of the function used to search for items. */
  search_function_callback_id: string;
  /**
   * @description A subgroup of settings that describe how AI interacts with your search connector. Contains a string
   * `description`, an array of `examples` (max 5), and a string `example_query`.
   */
  slackbot_metadata?: ManifestSearchSlackbotMetadata;
}

interface ManifestSearchSlackbotMetadata {
  description?: string;
  examples?: string[];
  example_query?: string;
}

interface ManifestShortcut {
  /** @description Specifies which {@link https://docs.slack.dev/interactivity/implementing-shortcuts type of shortcut} is being described. */
  type: 'global' | 'message';
  /** @description A string containing the name of the shortcut. */
  name: string;
  /** @description A string containing the callback_id of this shortcut. Maximum length is 255 characters. */
  callback_id: string;
  /** @description A string containing a short description of this shortcut. Maximum length is 150 characters. */
  description: string;
}

interface ManifestSlashCommand {
  /**
   * @description A string containing the actual slash command. Maximum length is 32 characters, and should include
   * the leading `/` character.
   */
  command: string;
  /**
   * @description A string containing a description of the slash command that will be displayed to users.
   * Maximum length is 2000 characters.
   */
  description: string;
  /**
   * @description A boolean that specifies whether or not channels, users, and links typed with
   * the slash command should be escaped. Defaults to `false`.
   */
  should_escape?: boolean;
  /**
   * @description A string containing the full `https` URL that acts as the
   * {@link https://docs.slack.dev/interactivity/implementing-slash-commands#creating_commands slash command's request URL}.
   */
  url?: string; // can be absent when enabling Socket Mode
  /** @description A string a short usage hint about the slash command for users. Maximum length is 1000 characters. */
  usage_hint?: string;
}

interface ManifestUserConnections {
  /** @description A boolean that specifies whether or not standardized app authentication is enabled for the app. */
  is_enabled: boolean;
  /**
   * @description An array of strings containing the hosts, without a scheme, that a provider's `auth_url` and
   * `disconnect_url` may use. Subdomains of a listed host are also allowed. The hosts are kept while `is_enabled` is
   * false, so turning standardized app authentication off only flips `is_enabled`.
   */
  auth_hosts: string[];
}

interface ManifestOAuthConfig {
  /**
   * @description A boolean that specifies whether or not the app supports
   * {@link https://docs.slack.dev/authentication/enterprise-managed-authorization enterprise-managed authorization}.
   */
  is_enterprise_managed_auth_supported?: boolean;
  /** @description A boolean that specifies whether or not {@link https://oauth.net/2/pkce/ PKCE} is enabled for the OAuth flow. */
  pkce_enabled?: boolean;
  /**
   * @description An array of strings containing
   * {@link https://docs.slack.dev/authentication/installing-with-oauth#asking OAuth redirect URLs}. A maximum of 1000
   * redirect URLs can be included in this array, and each URL has a maximum length of 2500 characters.
   */
  redirect_urls?: string[];
  /** @description A subgroup of settings that describe {@link https://docs.slack.dev/reference/scopes permission scopes} configuration. */
  scopes?: ManifestOAuthScopes;
  /** @description A boolean that indicates if token management should be enabled. */
  token_management_enabled?: boolean;
}

interface ManifestOAuthScopes {
  /**
   * @description An array of strings containing {@link https://docs.slack.dev/reference/scopes bot scopes} to request
   * upon app installation. A maximum of 255 scopes can be included in this array.
   */
  bot?: BotScope[];
  /**
   * @description An array of strings containing {@link https://docs.slack.dev/reference/scopes user scopes} to request
   * upon app installation. A maximum of 255 scopes can be included in this array.
   */
  user?: UserScope[];
  /**
   * @description An array of strings containing
   * {@link https://docs.slack.dev/authentication/installing-with-oauth#optional-scopes optional bot scopes}. Optional
   * scopes must also be listed in the corresponding bot fields. A maximum of 255 scopes can be included in this array.
   */
  bot_optional?: BotScope[];
  /**
   * @description An array of strings containing
   * {@link https://docs.slack.dev/authentication/installing-with-oauth#optional-scopes optional user scopes}. Optional
   * scopes must also be listed in the corresponding user fields. A maximum of 255 scopes can be included in this array.
   */
  user_optional?: UserScope[];
}

interface ManifestMCPServer {
  /**
   * @description A string referencing the key of an
   * {@link https://docs.slack.dev/reference/app-manifest#external-auth-providers external auth provider} to use for
   * authentication. Maximum length is 255 characters.
   */
  auth_provider_key?: string;
  /**
   * @description A string specifying the authentication type. Possible values are `dynamic_client_registration`,
   * `no_auth`, `manual_auth`, or `slack_identity_auth`.
   */
  auth_type: string;
  /** @description A string with a short description of what the MCP server lets Slackbot do. Maximum length is 80 characters. */
  description?: string;
  /** @description An object of HTTP headers to send with requests to the MCP server. */
  headers?: Record<string, string>;
  /**
   * @description A string containing an emoji to display as the icon for the MCP server, such as `:robot_face:`.
   * Maximum length is 100 characters.
   */
  icon_emoji?: string;
  /** @description A string containing the URL of the MCP server. Maximum length is 500 characters. */
  url: string;
}

interface ManifestSettings {
  /**
   * @description An array of strings that contain IP addresses that conform to the
   * {@link https://docs.slack.dev/concepts/security#verify Allowed IP Ranges feature}. Maximum 50 items.
   */
  allowed_ip_address_ranges?: string[];
  /** @description A boolean that specifies whether or not app-level token rotation is enabled. */
  app_level_token_rotation_enabled?: boolean;
  /** @description A subgroup of settings that describe {@link https://docs.slack.dev/apis/events-api Events API} configuration for the app. */
  event_subscriptions?: ManifestEventSubscriptions;
  /**
   * @description An object with a single boolean property, `incoming_webhooks_enabled`. Manifest validation accepts this
   * field, but it has no effect: it doesn't turn on
   * {@link https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks#enable_webhooks incoming webhooks},
   * and it isn't included when the manifest is exported. Turn on incoming webhooks in your app settings instead.
   */
  incoming_webhooks?: ManifestIncomingWebhooks;
  /** @description A subgroup of settings that describe {@link https://docs.slack.dev/interactivity interactivity} configuration for the app. */
  interactivity?: ManifestInteractivity;
  /** @description A boolean that indicates if the app is hosted by Slack. */
  is_hosted?: boolean;
  /** @description A boolean that specifies whether or not {@link https://docs.slack.dev/ai/slack-mcp-server/developing MCP} is enabled for the app. */
  is_mcp_enabled?: boolean;
  /**
   * @description A subgroup of settings that describe how a
   * {@link https://docs.slack.dev/app-management/add-to-slack managed app} installs. Only the manager app can set them,
   * with its user or bot token, and the app's users can't change or remove them.
   */
  managed_app_settings?: ManifestManagedAppSettings;
  /**
   * @description A boolean that specifies whether or not
   * {@link https://docs.slack.dev/enterprise/organization-ready-apps organization-wide deployment} is enabled. Must be
   * `true` if the manifest includes `functions`, `workflows`, `datastores`, `types`, `outgoing_domains`, or `events`. It
   * must also be `true` if `settings.function_runtime` is `slack`, `settings.is_hosted` is set,
   * `oauth_config.token_management_enabled` is `false`, or `oauth_config.is_enterprise_managed_auth_supported` is `true`.
   */
  org_deploy_enabled?: boolean;
  /** @description An object that indicates the use of SIWS Links. */
  siws_links?: ManifestSiwsLinks;
  /** @description A boolean that specifies whether or not {@link https://docs.slack.dev/apis/events-api/using-socket-mode Socket Mode} is enabled. */
  socket_mode_enabled?: boolean;
  /** @description A boolean that specifies whether or not {@link https://docs.slack.dev/authentication/using-token-rotation token rotation} is enabled. */
  token_rotation_enabled?: boolean;
  /**
   * @description A string that indicates the runtime of any `functions` declared in the manifest. Possible values are
   * `remote` for a self-hosted app or `slack` for an {@link https://docs.slack.dev/workflows app built with the Deno Slack SDK}.
   */
  function_runtime?: string;
}

interface ManifestEventSubscriptions {
  /**
   * @description An array of strings matching the event types you want the app to subscribe to.
   * A maximum of 100 event types can be used.
   * @see {@link https://docs.slack.dev/reference/events Event types}.
   */
  bot_events?: ManifestEvent[];
  /**
   * @description An array of strings matching the event types you want the app to subscribe to on
   * behalf of authorized users. A maximum of 100 event types can be used.
   * @see {@link https://docs.slack.dev/reference/events Event types}.
   */
  user_events?: ManifestEvent[];
  /**
   * @description A string containing the full `https` URL that acts as the
   * {@link https://docs.slack.dev/apis/events-api/using-http-request-urls#request-urls Events API request URL}.
   * If set, you'll need to manually verify the Request URL in the **App Manifest** section of your app's settings.
   * Maximum length is 3500 characters.
   */
  request_url?: string; // can be absent when enabling Socket Mode
  /**
   * @description An array of objects that contain two required properties: a string `app_id` and a string
   * `event_type`. A maximum of 20 subscriptions can be included in this array, and each `event_type` has a maximum
   * length of 50 characters.
   */
  metadata_subscriptions?: ManifestMetadataSubscription[];
}

interface ManifestMetadataSubscription {
  /** @description The ID of the app publishing the message metadata event. */
  app_id: string;
  /** @description The event type of the message metadata to subscribe to. */
  event_type: string;
}

interface ManifestIncomingWebhooks {
  /**
   * @description Accepted by manifest validation but has no effect. Turn on
   * {@link https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks#enable_webhooks incoming webhooks}
   * in your app settings instead.
   */
  incoming_webhooks_enabled?: boolean;
}

interface ManifestInteractivity {
  /** @description A boolean that specifies whether or not interactivity features are enabled. */
  is_enabled: boolean;
  /**
   * @description A string containing the full `https` URL that acts as the
   * {@link https://docs.slack.dev/interactivity/handling-user-interaction#setup interactive **Options Load URL**}. Maximum
   * length is 3500 characters.
   */
  message_menu_options_url?: string;
  /**
   * @description A string containing the full `https` URL that acts as the
   * {@link https://docs.slack.dev/interactivity/handling-user-interaction#setup interactive **Request URL**}. Maximum
   * length is 3500 characters.
   */
  request_url?: string; // can be absent when enabling Socket Mode
}

interface ManifestManagedAppSettings {
  /**
   * @description A string containing the full `https` URL of the managed app's page on the platform that manages it.
   * Slack shows it on the app's settings banner and app card, to send users back to that platform.
   */
  external_app_management_url?: string;
  /**
   * @description A boolean that specifies whether or not the managed app's install buttons are hidden on its app
   * settings page. When `true`, Slack also hides the app's tokens and credentials and makes its redirect URLs
   * read-only. Refer to
   * {@link https://docs.slack.dev/app-management/add-to-slack/technical-considerations#managed-app-settings managed app settings}
   * for details.
   */
  is_install_from_slack_disabled?: boolean;
}

interface ManifestSiwsLinks {
  /** @description A string that follows the pattern ^https:\/\/ and indicates the URI. Maximum length is 3500 characters. */
  initiate_uri?: string;
}

interface ManifestFunction {
  /** @description The name of your function. */
  title: string;
  /** @description A description of your function. */
  description: string;
  /** @description Input parameters that your function will accept. */
  input_parameters: ManifestParameters;
  /** @description Output parameters that your function will produce. */
  output_parameters: ManifestParameters;
}

interface ManifestParameters {
  /**
   * @description A map of property names to property definitions describing the parameter set.
   * Maximum of 50 property names can be defined.
   */
  properties: Record<string, ManifestParameterProperty>;
  /** @description Array of strings matching the propert names defined in `properties`. */
  required?: string[];
}

export type ManifestParameterProperty =
  | CommonManifestParameterProperty
  | StringManifestParameterProperty
  | NumberManifestParameterProperty;

interface CommonManifestParameterProperty {
  /** @description The type of the property. */
  type: string;
  /** @description The description of the property. */
  description?: string;
  /** @description The title of the property. */
  title?: string;
  /** @description Property usage hint. */
  hint?: string;
  /** @description Whether the property is required. */
  is_required?: boolean;
  /** @description The name of the property. */
  name?: string;
}

interface StringManifestParameterProperty extends CommonManifestParameterProperty {
  /** @description The type of the property. For strings, this will always be `string`. */
  type: 'string';
  minLength?: number;
  maxLength?: number;
}

interface NumberManifestParameterProperty extends CommonManifestParameterProperty {
  /** @description The type of the property. For numbers, this will always be `number`. */
  type: 'number';
  minimum?: number;
  maximum?: number;
}

// TODO: add more types that we support

interface ManifestDatastore {
  /** @description A unique string. */
  primary_key: string;
  /** @description An object of datastore attributes. Max 100 attributes per datastore. */
  attributes: Record<string, ManifestDatastoreAttribute>;
  /**
   * @description A string that represents the time to live attribute. See
   * {@link https://docs.slack.dev/tools/deno-slack-sdk/guides/deleting-items-from-a-datastore#delete-automatically Delete items automatically}
   * in the datastore documentation for more information.
   */
  time_to_live_attribute?: string;
}

interface ManifestDatastoreAttribute {
  /** @description A string representing the object type of the attribute. */
  type: string;
  /**
   * @description An object with two properties: a required string `type` and `properties`, which is an array of
   * strings.
   */
  items?: Record<string, unknown>;
  /** @description An object array of properties. */
  properties?: Record<string, unknown>;
}

interface ManifestExternalAuthProviders {
  oauth2?: Record<string, ManifestOAuth2Provider>;
}

interface ManifestOAuth2Provider {
  /** @description Can be either `CUSTOM` or `SLACK_PROVIDED`. */
  provider_type: 'CUSTOM' | 'SLACK_PROVIDED' | (string & {});
  /**
   * @description If `provider_type` is `SLACK_PROVIDED`, the object contains a string `client_id` and an array
   * `scope`. If `provider_type` is `CUSTOM`, the object contains a `client_id`, `provider_name`, `authorization_url`,
   * `token_url`, `scope`, and `identity_config`, and can also contain `scope_groups`, `authorization_url_extras`,
   * `use_pkce`, `use_app_aware_redirect_callback`, and `token_url_config`.
   */
  options: ManifestOAuth2ProviderOptions;
}

interface ManifestOAuth2ProviderOptions {
  /** @description String, max 1024 characters. */
  client_id: string;
  /** @description String, min length of 2 and max of 255 characters. */
  provider_name?: string;
  /** @description String, min length of 5 and max of 255 characters. Must follow the pattern ^https:\/\/. */
  authorization_url?: string;
  /** @description String, min length of 5 and max of 255 characters. Must follow the pattern ^https:\/\/. */
  token_url?: string;
  /** @description String array of scopes. */
  scope: string[];
  /**
   * @description A map of named scope groups. Each group is an object with a required `scope` array of unique scope
   * strings.
   */
  scope_groups?: Record<string, ManifestOAuth2ScopeGroup>;
  /** @description Object of extras configurations. */
  authorization_url_extras?: Record<string, string>;
  /**
   * @description Identity configuration object, or `null`. The object contains a `url` and `account_identifier`, and
   * can also contain `headers`, `body`, and `http_method_type`. See
   * {@link https://docs.slack.dev/reference/app-manifest#identity-config identity config object} for details.
   */
  identity_config?: ManifestOAuth2IdentityConfig | null;
  /** @description Boolean flag indicating if this provider uses PKCE. */
  use_pkce?: boolean;
  /**
   * @description Boolean flag indicating if the redirect URI for this provider's OAuth 2.0 flow is built from the app
   * ID and the provider.
   */
  use_app_aware_redirect_callback?: boolean;
  /** @description An object with one boolean value, `use_basic_auth_scheme`. */
  token_url_config?: ManifestOAuth2TokenUrlConfig;
}

interface ManifestOAuth2ScopeGroup {
  scope: string[];
}

interface ManifestOAuth2IdentityConfig {
  /** @description String, min length of 5 and max of 255. Must follow pattern ^https:\/\/. */
  url: string;
  /**
   * @description String, min length of 1 and max of 255. Must be a JSONPath expression that follows the pattern
   * `^\$\.(.)+`, such as `$.user.id`.
   */
  account_identifier: string;
  /** @description An object of headers. */
  headers?: Record<string, string>;
  /** @description An object of the request body. */
  body?: Record<string, unknown>;
  /** @description Can be either `GET` or `POST`. */
  http_method_type?: 'GET' | 'POST' | (string & {});
}

interface ManifestOAuth2TokenUrlConfig {
  use_basic_auth_scheme?: boolean;
}

interface ManifestCompliance {
  /** @description FedRAMP certification. */
  fedramp_authorization?: 'None' | 'Customer Responsibility' | 'Low' | 'Moderate' | 'High' | (string & {});
  /** @description Department of Defense (DoD) Cloud Computing Security Requirements Guide (SRG) impact level. */
  dod_srg_ilx?: 'None' | 'Customer Responsibility' | 'IL2' | 'IL4' | 'IL5' | 'IL6' | (string & {});
  /** @description ITAR compliance. */
  itar_compliant?: 'Yes' | 'No' | 'Customer Responsibility' | (string & {});
}

// https://docs.slack.dev/reference/scopes?token_types=Bot
// var scopes = [].slice.call(document.getElementsByClassName('apiReferenceFilterableList__listItemLink'))
// .map(e => '"' + e.innerText + '"').join(' | '); console.log("type BotScope = " + scopes + ";");
type BotScope =
  | 'app_mentions:read'
  | 'assistant:write'
  | 'bookmarks:read'
  | 'bookmarks:write'
  | 'calls:read'
  | 'calls:write'
  | 'canvases:read'
  | 'canvases:write'
  | 'channels:history'
  | 'channels:join'
  | 'channels:manage'
  | 'channels:read'
  | 'channels:write.invites'
  | 'channels:write.topic'
  | 'chat:write'
  | 'chat:write.customize'
  | 'chat:write.public'
  | 'code_channels:manage'
  | 'commands'
  | 'conversations.connect:manage'
  | 'conversations.connect:read'
  | 'conversations.connect:write'
  | 'datastore:read'
  | 'datastore:write'
  | 'developer_accounts:write'
  | 'developer_sandboxes:read'
  | 'developer_sandboxes:write'
  | 'dnd:read'
  | 'emoji:read'
  | 'files:read'
  | 'files:write'
  | 'groups:history'
  | 'groups:read'
  | 'groups:write'
  | 'groups:write.invites'
  | 'groups:write.topic'
  | 'im:history'
  | 'im:read'
  | 'im:write'
  | 'im:write.topic'
  | 'incoming-webhook'
  | 'links.embed:write'
  | 'links:read'
  | 'links:write'
  | 'lists:read'
  | 'lists:write'
  | 'managed_apps:install'
  | 'mcp:connect'
  | 'metadata.message:read'
  | 'mpim:history'
  | 'mpim:read'
  | 'mpim:write'
  | 'mpim:write.invites'
  | 'mpim:write.topic'
  | 'none'
  | 'pins:read'
  | 'pins:write'
  | 'reactions:read'
  | 'reactions:write'
  | 'reminders:read'
  | 'reminders:write'
  | 'remote_files:read'
  | 'remote_files:share'
  | 'remote_files:write'
  | 'search:read.enterprise'
  | 'search:read.files'
  | 'search:read.public'
  | 'search:read.users'
  | 'skills:read'
  | 'skills:write'
  | 'team.billing:read'
  | 'team.preferences:read'
  | 'team:read'
  | 'tokens.basic'
  | 'triggers:read'
  | 'triggers:write'
  | 'usergroups:read'
  | 'usergroups:write'
  | 'users.profile:read'
  | 'users:read'
  | 'users:read.email'
  | 'users:write'
  | 'workflow.steps:execute'
  | 'workflows.templates:read'
  | 'workflows.templates:write';

// https://docs.slack.dev/reference/scopes?token_types=User
// var scopes = [].slice.call(document.getElementsByClassName('apiReferenceFilterableList__listItemLink'))
// .map(e => ''' + e.innerText + ''').join(' | '); console.log('type UserScope = ' + scopes + ';');
type UserScope =
  | 'admin'
  | 'admin.analytics:read'
  | 'admin.app_activities:read'
  | 'admin.apps:read'
  | 'admin.apps:write'
  | 'admin.barriers:read'
  | 'admin.barriers:write'
  | 'admin.chat:read'
  | 'admin.chat:write'
  | 'admin.conversations:manage_objects'
  | 'admin.conversations:read'
  | 'admin.conversations:write'
  | 'admin.invites:read'
  | 'admin.invites:write'
  | 'admin.roles:read'
  | 'admin.roles:write'
  | 'admin.skills:read'
  | 'admin.skills:write'
  | 'admin.teams:read'
  | 'admin.teams:write'
  | 'admin.usergroups:read'
  | 'admin.usergroups:write'
  | 'admin.users:read'
  | 'admin.users:write'
  | 'admin.workflows:read'
  | 'admin.workflows:write'
  | 'auditlogs:read'
  | 'bookmarks:read'
  | 'bookmarks:write'
  | 'calls:read'
  | 'calls:write'
  | 'canvases:read'
  | 'canvases:write'
  | 'channels:history'
  | 'channels:read'
  | 'channels:write'
  | 'channels:write.invites'
  | 'channels:write.topic'
  | 'chat:write'
  | 'chat:write:bot'
  | 'chat:write:user'
  | 'commands'
  | 'dnd:read'
  | 'dnd:write'
  | 'email'
  | 'emoji:read'
  | 'files:read'
  | 'files:write'
  | 'files:write:user'
  | 'groups:history'
  | 'groups:read'
  | 'groups:write'
  | 'groups:write.invites'
  | 'groups:write.topic'
  | 'hosting:read'
  | 'identify'
  | 'identity.avatar'
  | 'identity.basic'
  | 'identity.email'
  | 'identity.team'
  | 'im:history'
  | 'im:read'
  | 'im:write'
  | 'im:write.topic'
  | 'incoming-webhook'
  | 'links.embed:write'
  | 'links:read'
  | 'links:write'
  | 'lists:read'
  | 'lists:write'
  | 'managed_apps:install'
  | 'mpim:history'
  | 'mpim:read'
  | 'mpim:write'
  | 'mpim:write.invites'
  | 'mpim:write.topic'
  | 'openid'
  | 'pins:read'
  | 'pins:write'
  | 'profile'
  | 'reactions:read'
  | 'reactions:write'
  | 'reminders:read'
  | 'reminders:write'
  | 'remote_files:read'
  | 'remote_files:share'
  | 'search:read'
  | 'search:read.files'
  | 'search:read.im'
  | 'search:read.mpim'
  | 'search:read.private'
  | 'search:read.public'
  | 'search:read.users'
  | 'skills:read'
  | 'skills:write'
  | 'slackbot.metrics:read'
  | 'stars:read'
  | 'stars:write'
  | 'team.billing:read'
  | 'team.preferences:read'
  | 'team:read'
  | 'todos:read'
  | 'todos:write'
  | 'tokens.basic'
  | 'usergroups:read'
  | 'usergroups:write'
  | 'users.profile:read'
  | 'users.profile:write'
  | 'users:read'
  | 'users:read.email'
  | 'users:write'
  | 'workflows.templates:read'
  | 'workflows.templates:write';

// https://docs.slack.dev/reference/scopes?token_types=Configuration
// var scopes = [].slice.call(document.getElementsByClassName('apiReferenceFilterableList__listItemLink'))
// .map(e => ''' + e.innerText + ''').join(' | '); console.log('export type AnyConfigurationScope = ' + scopes + ';');
export type AnyManifestConfigurationScope = 'app_configurations:read' | 'app_configurations:write';

export type AppManifestLevelScopes = 'authorizations:read' | 'connections:write';

// https://docs.slack.dev/reference/events
// var events = [].slice.call(document.getElementsByClassName('apiReferenceFilterableList__listItemLink'))
// .map(e => '"' + e.innerText + '"').join(' | '); console.log("export type AnyMafifestEvent = " + events + ";");
type ManifestEvent =
  | 'agent_session_stopped'
  | 'agent_session_title_changed'
  | 'app_context_changed'
  | 'app_deleted'
  | 'app_home_opened'
  | 'app_installed'
  | 'app_mention'
  | 'app_rate_limited'
  | 'app_requested'
  | 'app_uninstalled'
  | 'app_uninstalled_team'
  | 'assistant_thread_context_changed'
  | 'assistant_thread_started'
  | 'call_rejected'
  | 'channel_archive'
  | 'channel_created'
  | 'channel_deleted'
  | 'channel_history_changed'
  | 'channel_id_changed'
  | 'channel_left'
  | 'channel_rename'
  | 'channel_shared'
  | 'channel_unarchive'
  | 'channel_unshared'
  | 'dnd_updated'
  | 'dnd_updated_user'
  | 'email_domain_changed'
  | 'emoji_changed'
  | 'entity_comments_requested'
  | 'entity_details_requested'
  | 'file_change'
  | 'file_comment_added'
  | 'file_comment_deleted'
  | 'file_comment_edited'
  | 'file_created'
  | 'file_deleted'
  | 'file_public'
  | 'file_shared'
  | 'file_unshared'
  | 'function_executed'
  | 'grid_migration_finished'
  | 'grid_migration_started'
  | 'group_archive'
  | 'group_close'
  | 'group_deleted'
  | 'group_history_changed'
  | 'group_left'
  | 'group_open'
  | 'group_rename'
  | 'group_unarchive'
  | 'im_close'
  | 'im_created'
  | 'im_history_changed'
  | 'im_open'
  | 'invite_requested'
  | 'link_shared'
  | 'managed_app_deleted'
  | 'member_joined_channel'
  | 'member_left_channel'
  | 'message'
  | 'message.app_home'
  | 'message.channels'
  | 'message.groups'
  | 'message.im'
  | 'message.mpim'
  | 'message.session'
  | 'message_metadata_deleted'
  | 'message_metadata_posted'
  | 'message_metadata_updated'
  | 'pin_added'
  | 'pin_removed'
  | 'reaction_added'
  | 'reaction_removed'
  | 'resources_added'
  | 'resources_removed'
  | 'scope_denied'
  | 'scope_granted'
  | 'shared_channel_invite_accepted'
  | 'shared_channel_invite_approved'
  | 'shared_channel_invite_declined'
  | 'shared_channel_invite_received'
  | 'shared_channel_invite_requested'
  | 'star_added'
  | 'star_removed'
  | 'subteam_created'
  | 'subteam_members_changed'
  | 'subteam_self_added'
  | 'subteam_self_removed'
  | 'subteam_updated'
  | 'team_access_granted'
  | 'team_access_revoked'
  | 'team_domain_change'
  | 'team_join'
  | 'team_rename'
  | 'tokens_revoked'
  | 'url_verification'
  | 'user_change'
  | 'user_connection'
  | 'user_connection_status_requested'
  | 'user_guest_status_changed'
  | 'user_huddle_changed'
  | 'user_profile_changed'
  | 'user_resource_denied'
  | 'user_resource_granted'
  | 'user_resource_removed'
  | 'user_status_changed'
  | 'workflow_deleted'
  | 'workflow_published'
  | 'workflow_step_deleted'
  | 'workflow_step_execute'
  | 'workflow_unpublished';
