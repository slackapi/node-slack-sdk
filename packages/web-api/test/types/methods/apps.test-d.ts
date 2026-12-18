import { expectAssignable, expectError, expectType } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// apps.auth.external.delete
// -- sad path
expectError(
  web.apps.auth.external.delete({
    external_token_id: 12345,
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.auth.external.delete>>([]);
expectAssignable<Parameters<typeof web.apps.auth.external.delete>>([{}]);
expectAssignable<Parameters<typeof web.apps.auth.external.delete>>([
  {
    app_id: 'A12345',
    provider_key: 'google_provider',
    external_token_id: 'Et12345ABCDE',
  },
]);

// apps.auth.external.get
// -- sad path
expectError(web.apps.auth.external.get());
expectError(web.apps.auth.external.get({}));
expectError(
  web.apps.auth.external.get({
    force_refresh: true,
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.auth.external.get>>([
  {
    external_token_id: 'Et12345ABCDE',
  },
]);
expectAssignable<Parameters<typeof web.apps.auth.external.get>>([
  {
    external_token_id: 'Et12345ABCDE',
    force_refresh: true,
  },
]);
web.apps.auth.external.get({ external_token_id: 'Et12345ABCDE' }).then((response) => {
  expectType<string | undefined>(response.external_token);
});

// apps.collaborators.add
// -- sad path
expectError(web.apps.collaborators.add());
expectError(web.apps.collaborators.add({}));
expectError(
  web.apps.collaborators.add({
    app_id: 'A12345',
  }),
);
expectError(
  web.apps.collaborators.add({
    user_id: 'U12345',
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.collaborators.add>>([
  {
    app_id: 'A12345',
    user_id: 'U12345',
  },
]);
web.apps.collaborators.add({ app_id: 'A12345', user_id: 'U12345' }).then((response) => {
  expectType<boolean>(response.ok);
});

// apps.collaborators.list
// -- sad path
expectError(web.apps.collaborators.list());
expectError(web.apps.collaborators.list({}));
expectError(
  web.apps.collaborators.list({
    cursor: 'dXNlcjpVMDYxTkZUVDI=',
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.collaborators.list>>([
  {
    app_id: 'A12345',
  },
]);
expectAssignable<Parameters<typeof web.apps.collaborators.list>>([
  {
    app_id: 'A12345',
    cursor: 'dXNlcjpVMDYxTkZUVDI=',
    limit: 50,
  },
]);
web.apps.collaborators.list({ app_id: 'A12345' }).then((response) => {
  expectType<string | undefined>(response.collaborators?.[0]?.user_id);
});

// apps.collaborators.remove
// -- sad path
expectError(web.apps.collaborators.remove());
expectError(web.apps.collaborators.remove({}));
expectError(
  web.apps.collaborators.remove({
    app_id: 'A12345',
  }),
);
expectError(
  web.apps.collaborators.remove({
    user_id: 'U12345',
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.collaborators.remove>>([
  {
    app_id: 'A12345',
    user_id: 'U12345',
  },
]);
web.apps.collaborators.remove({ app_id: 'A12345', user_id: 'U12345' }).then((response) => {
  expectType<string[] | undefined>(response.warnings);
});

// apps.connectManager
// -- sad path
expectError(web.apps.connectManager());
expectError(web.apps.connectManager({}));
// -- happy path
expectAssignable<Parameters<typeof web.apps.connectManager>>([
  {
    app_id: 'A12345',
  },
]);
web.apps.connectManager({ app_id: 'A12345' }).then((response) => {
  expectType<boolean>(response.ok);
});

// apps.connections.open
// -- sad path
// -- happy path
expectAssignable<Parameters<typeof web.apps.connections.open>>([{}]); // all optional args
expectAssignable<Parameters<typeof web.apps.connections.open>>([]); // no arg is fine

// apps.disconnectManager
// -- sad path
expectError(web.apps.disconnectManager());
expectError(web.apps.disconnectManager({}));
// -- happy path
expectAssignable<Parameters<typeof web.apps.disconnectManager>>([
  {
    app_id: 'A12345',
  },
]);
web.apps.disconnectManager({ app_id: 'A12345' }).then((response) => {
  expectType<boolean>(response.ok);
});

// apps.event.authorizations.list
// -- sad path
expectError(web.apps.event.authorizations.list()); // lacking argument
expectError(web.apps.event.authorizations.list({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.apps.event.authorizations.list>>([
  {
    event_context: '12345',
  },
]);

// apps.icon.set
// -- sad path
expectError(web.apps.icon.set()); // lacking argument
expectError(web.apps.icon.set({})); // empty argument
expectError(
  web.apps.icon.set({
    file: Buffer.from([1]), // missing app_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.icon.set>>([
  {
    app_id: 'A1234',
    file: Buffer.from([1]),
  },
]);
expectAssignable<Parameters<typeof web.apps.icon.set>>([
  {
    app_id: 'A1234',
    url: 'https://example.com/icon.png',
  },
]);

// apps.managed.permissions.set
// -- sad path
expectError(web.apps.managed.permissions.set()); // lacking argument
expectError(web.apps.managed.permissions.set({})); // empty argument
expectError(
  web.apps.managed.permissions.set({
    app_id: 'A1234', // missing permissions
  }),
);
expectError(
  web.apps.managed.permissions.set({
    permissions: 'everyone', // missing app_id
  }),
);
expectError(
  web.apps.managed.permissions.set({
    app_id: 'A1234',
    permissions: 'no_one', // invalid permissions
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.managed.permissions.set>>([
  {
    app_id: 'A1234',
    permissions: 'everyone',
  },
]);
expectAssignable<Parameters<typeof web.apps.managed.permissions.set>>([
  {
    app_id: 'A1234',
    permissions: 'app_owner',
  },
]);

// apps.managed.teamAccess.revoke
// -- sad path
expectError(web.apps.managed.teamAccess.revoke());
expectError(web.apps.managed.teamAccess.revoke({}));
expectError(
  web.apps.managed.teamAccess.revoke({
    app_id: 'A12345',
  }),
);
expectError(
  web.apps.managed.teamAccess.revoke({
    team_ids: ['T00000001', 'T00000002'],
  }),
);
expectError(
  web.apps.managed.teamAccess.revoke({
    app_id: 'A12345',
    team_ids: [],
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.managed.teamAccess.revoke>>([
  {
    app_id: 'A12345',
    team_ids: ['T00000001', 'T00000002'],
  },
]);
expectAssignable<Parameters<typeof web.apps.managed.teamAccess.revoke>>([
  {
    app_id: 'A12345',
    team_ids: ['T00000001', 'T00000002'],
    exclude_future_workspaces: true,
  },
]);
web.apps.managed.teamAccess.revoke({ app_id: 'A12345', team_ids: ['T00000001'] }).then((response) => {
  expectType<boolean>(response.ok);
});

// apps.managedInstall
// -- sad path
expectError(web.apps.managedInstall());
expectError(web.apps.managedInstall({}));
expectError(
  web.apps.managedInstall({
    team_id: 'T00000001',
  }),
);
expectError(
  web.apps.managedInstall({
    app_id: 'A12345',
    team_id: 'T00000001',
    team_ids: ['T00000002'],
  }),
);
expectError(
  web.apps.managedInstall({
    app_id: 'A12345',
    team_ids: [],
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.managedInstall>>([
  {
    app_id: 'A12345',
  },
]);
expectAssignable<Parameters<typeof web.apps.managedInstall>>([
  {
    app_id: 'A12345',
    team_id: 'E00000001',
    exclude_future_workspaces: true,
    bot_scopes: ['chat:write'],
    user_scopes: ['users:read'],
    request_approval: true,
    approval_request_reason: 'Install the reporting app',
  },
]);
expectAssignable<Parameters<typeof web.apps.managedInstall>>([
  {
    app_id: 'A12345',
    team_ids: ['T00000001', 'T00000002'],
  },
]);
web.apps.managedInstall({ app_id: 'A12345' }).then((response) => {
  expectType<string | undefined>(response.api_access_tokens?.bot_access_token);
  expectType<string | undefined>(response.api_access_tokens?.app_level_token);
  expectType<string | undefined>(response.request_id);
});

// apps.manifest.create
// -- sad path
expectError(web.apps.manifest.create()); // lacking argument
expectError(web.apps.manifest.create({})); // empty argument
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Connector' },
      features: {
        user_connections: {
          // missing is_enabled
          auth_hosts: ['example.com'],
        },
      },
    },
  }),
);
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Connector' },
      features: {
        user_connections: {
          // missing auth_hosts
          is_enabled: true,
        },
      },
    },
  }),
);
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Agent' },
      features: {
        agent_view: {
          // a suggested prompt requires both title and message
          suggested_prompts: [{ title: 'Summarize' }],
        },
      },
    },
  }),
);
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Agent' },
      features: {
        code_channels: {
          // enabled is a boolean
          enabled: 'true',
        },
      },
    },
  }),
);
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Agent' },
      mcp_servers: {
        // auth_type is required
        dashboards: { url: 'https://example.com/mcp' },
      },
    },
  }),
);
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Search' },
      features: {
        search: {
          // search_function_callback_id is required
          search_filters_function_callback_id: 'search_filters',
        },
      },
    },
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: {
        name: 'Bare Minimum',
      },
    },
  },
]);
// -- happy path: agent_view, the App Home Tasks tab, optional scopes, agent events, and metadata subscriptions
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Agent' },
      features: {
        agent_view: {
          agent_description: 'Helps you get things done',
          suggested_prompts: [{ title: 'Summarize', message: 'Summarize this channel' }],
          actions: [{ name: 'summarize', description: 'Summarize the current view' }],
        },
        app_home: {
          agent_tasks_enabled: false,
        },
      },
      oauth_config: {
        scopes: {
          bot: ['chat:write'],
          bot_optional: ['channels:history'],
          user_optional: ['search:read'],
        },
      },
      settings: {
        event_subscriptions: {
          bot_events: ['app_context_changed'],
          metadata_subscriptions: [{ app_id: 'A1234', event_type: 'my_metadata_event' }],
        },
      },
    },
  },
]);
// -- happy path: assistant_view actions
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Assistant' },
      features: {
        assistant_view: {
          assistant_description: 'Helps you get things done',
          actions: [{ name: 'summarize', description: 'Summarize the current view' }],
        },
      },
    },
  },
]);
// -- happy path: mcp_servers
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Agent' },
      mcp_servers: {
        dashboards: {
          url: 'https://example.com/mcp',
          auth_type: 'dynamic_client_registration',
          description: 'Query dashboards and metrics',
          headers: { 'X-Team': 'example' },
          icon_emoji: ':bar_chart:',
          auth_provider_key: 'google',
        },
      },
      settings: {
        is_mcp_enabled: true,
      },
    },
  },
]);
// -- happy path: rich_previews and search
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Search' },
      features: {
        rich_previews: {
          allow_same_origin: false,
          domain_allowlist: ['example.com'],
          entity_types: ['slack#/entities/task'],
          is_active: true,
          slug: { hide_display_id: true },
        },
        search: {
          search_filters_function_callback_id: 'search_filters',
          search_function_callback_id: 'search',
          slackbot_metadata: {
            description: 'Searches the example knowledge base',
            examples: ['Find the onboarding guide'],
            example_query: 'onboarding guide',
          },
        },
      },
    },
  },
]);
// -- happy path: oauth_config, documented scopes and token rotation
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Agent' },
      oauth_config: {
        is_enterprise_managed_auth_supported: false,
        pkce_enabled: true,
        scopes: {
          bot: ['assistant:write', 'canvases:write', 'lists:write', 'search:read.public'],
          user: ['search:read.im', 'todos:read'],
        },
        token_management_enabled: true,
      },
      settings: {
        app_level_token_rotation_enabled: true,
        token_rotation_enabled: true,
      },
    },
  },
]);
// -- happy path: documented Events API events
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Agent' },
      settings: {
        event_subscriptions: {
          bot_events: ['agent_session_stopped', 'function_executed', 'message.session'],
          user_events: ['user_guest_status_changed'],
        },
      },
    },
  },
]);
// -- happy path: a manager app subscribes to managed_app_deleted
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Manager' },
      settings: {
        event_subscriptions: {
          bot_events: ['managed_app_deleted'],
        },
      },
    },
  },
]);
// -- happy path: hosted settings and SIWS links
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Hosted' },
      settings: {
        function_runtime: 'slack',
        is_hosted: true,
        org_deploy_enabled: true,
        siws_links: { initiate_uri: 'https://example.com/siws' },
      },
    },
  },
]);
// -- happy path: managed app settings
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Managed' },
      settings: {
        managed_app_settings: {
          external_app_management_url: 'https://example.com/apps/A0123456789',
          is_install_from_slack_disabled: true,
        },
      },
    },
  },
]);
// -- happy path: datastores and outgoing domains
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Drafts' },
      datastores: {
        drafts: {
          primary_key: 'id',
          time_to_live_attribute: 'expire_ts',
          attributes: {
            id: { type: 'string' },
            expire_ts: { type: 'slack#/types/timestamp' },
            tags: { type: 'array', items: { type: 'string' } },
          },
        },
      },
      outgoing_domains: ['api.example.com'],
      settings: {
        function_runtime: 'slack',
        org_deploy_enabled: true,
      },
    },
  },
]);
// -- sad path: a datastore without a primary_key
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Drafts' },
      datastores: {
        drafts: {
          attributes: { id: { type: 'string' } },
        },
      },
    },
  }),
);
// -- happy path: function parameters
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Time Off' },
      functions: {
        review_request: {
          title: 'Review request',
          description: 'Asks the approver to review a request',
          input_parameters: {
            properties: {
              approver: {
                type: 'slack#/types/user_id',
                name: 'approver',
                is_required: true,
              },
            },
            required: ['approver'],
          },
          output_parameters: { properties: {} },
        },
      },
    },
  },
]);
// -- sad path: a function parameter with a string is_required
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Time Off' },
      functions: {
        review_request: {
          title: 'Review request',
          description: 'Asks the approver to review a request',
          input_parameters: {
            properties: {
              approver: { type: 'slack#/types/user_id', is_required: 'yes' },
            },
          },
          output_parameters: { properties: {} },
        },
      },
    },
  }),
);
// -- happy path: external auth providers
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Connected' },
      external_auth_providers: {
        oauth2: {
          github: {
            provider_type: 'CUSTOM',
            options: {
              client_id: 'Your Client ID',
              provider_name: 'GitHub',
              authorization_url: 'https://github.com/login/oauth/authorize',
              token_url: 'https://github.com/login/oauth/access_token',
              scope: ['read:user'],
              identity_config: {
                url: 'https://api.github.com/user',
                account_identifier: '$.login',
                headers: { Accept: 'application/vnd.github+json' },
                http_method_type: 'GET',
              },
              use_pkce: true,
              token_url_config: { use_basic_auth_scheme: false },
            },
          },
          google: {
            provider_type: 'SLACK_PROVIDED',
            options: {
              client_id: 'Your Client ID',
              scope: ['https://www.googleapis.com/auth/userinfo.email'],
            },
          },
        },
      },
    },
  },
]);
// -- happy path: external auth provider scope groups, app aware redirects and a null identity config
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Connected' },
      external_auth_providers: {
        oauth2: {
          github: {
            provider_type: 'CUSTOM',
            options: {
              client_id: 'Your Client ID',
              provider_name: 'GitHub',
              authorization_url: 'https://github.com/login/oauth/authorize',
              token_url: 'https://github.com/login/oauth/access_token',
              scope: ['read:user'],
              scope_groups: { repositories: { scope: ['repo'] } },
              identity_config: null,
              use_app_aware_redirect_callback: true,
            },
          },
        },
      },
    },
  },
]);
// -- sad path: an external auth provider without a client_id
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Connected' },
      external_auth_providers: {
        oauth2: {
          google: {
            provider_type: 'SLACK_PROVIDED',
            options: { scope: [] },
          },
        },
      },
    },
  }),
);
// -- sad path: an external auth provider scope group without its scope
expectError(
  web.apps.manifest.create({
    manifest: {
      display_information: { name: 'Connected' },
      external_auth_providers: {
        oauth2: {
          github: {
            provider_type: 'CUSTOM',
            options: { client_id: 'Your Client ID', scope: [], scope_groups: { repositories: {} } },
          },
        },
      },
    },
  }),
);
// -- happy path: Slack Marketplace and compliance
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      _metadata: { major_version: 2 },
      app_directory: {
        app_directory_categories: ['Productivity'],
        use_direct_install: true,
        direct_install_url: 'https://example.com/slack/install',
        installation_landing_page: 'https://example.com/slack',
        privacy_policy_url: 'https://example.com/privacy',
        support_url: 'https://example.com/support',
        support_email: 'support@example.com',
        supported_languages: ['English'],
        pricing: 'Free',
      },
      display_information: { name: 'Listed' },
      compliance: {
        fedramp_authorization: 'Moderate',
        dod_srg_ilx: 'IL4',
        itar_compliant: 'Yes',
      },
    },
  },
]);
// -- happy path: compliance values from string variables
declare const certification: string;
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Listed' },
      compliance: {
        fedramp_authorization: certification,
        dod_srg_ilx: certification,
        itar_compliant: certification,
      },
    },
  },
]);
// -- sad path: an app directory listing without its pricing
expectError(
  web.apps.manifest.create({
    manifest: {
      app_directory: {
        installation_landing_page: 'https://example.com/slack',
        privacy_policy_url: 'https://example.com/privacy',
        support_url: 'https://example.com/support',
        support_email: 'support@example.com',
        supported_languages: ['English'],
      },
      display_information: { name: 'Listed' },
    },
  }),
);
// -- happy path: code_channels
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Agent' },
      features: {
        code_channels: {
          enabled: true,
          slash_command_url: 'https://example.com/slack/code-channel-commands',
          suppress_mention_ephemeral: false,
        },
      },
      oauth_config: {
        scopes: {
          bot: ['app_mentions:read', 'code_channels:manage'],
        },
      },
    },
  },
]);
// -- happy path: user_connections
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Connector' },
      features: {
        user_connections: {
          is_enabled: true,
          auth_hosts: ['example.com', 'auth.example.com'],
        },
      },
      settings: {
        event_subscriptions: {
          bot_events: ['user_connection', 'user_connection_status_requested'],
        },
        socket_mode_enabled: true,
      },
    },
  },
]);
expectAssignable<Parameters<typeof web.apps.manifest.create>>([
  {
    manifest: {
      display_information: { name: 'Connector' },
      features: {
        user_connections: {
          is_enabled: false,
          auth_hosts: ['example.com'],
        },
      },
    },
  },
]);

// apps.manifest.delete
// -- sad path
expectError(web.apps.manifest.delete()); // lacking argument
expectError(web.apps.manifest.delete({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.apps.manifest.delete>>([
  {
    app_id: 'A1234',
  },
]);

// apps.manifest.export
// -- sad path
expectError(web.apps.manifest.export()); // lacking argument
expectError(web.apps.manifest.export({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.apps.manifest.export>>([
  {
    app_id: 'A1234',
  },
]);

// apps.manifest.update
// -- sad path
expectError(web.apps.manifest.update()); // lacking argument
expectError(web.apps.manifest.update({})); // empty argument
expectError(
  web.apps.manifest.update({
    app_id: 'A1234', // missing manifest
  }),
);
expectError(
  web.apps.manifest.update({
    manifest: {
      // missing app_id
      display_information: {
        name: 'Bare Minimum',
      },
    },
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.manifest.update>>([
  {
    app_id: 'A1234',
    manifest: {
      display_information: {
        name: 'Bare Minimum',
      },
    },
  },
]);

// apps.manifest.validate
// -- sad path
expectError(web.apps.manifest.validate()); // lacking argument
expectError(web.apps.manifest.validate({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.apps.manifest.validate>>([
  {
    manifest: {
      display_information: {
        name: 'Bare Minimum',
      },
    },
  },
]);

// apps.user.connection.bulkUpdate
// -- sad path
expectError(web.apps.user.connection.bulkUpdate()); // lacking argument
expectError(web.apps.user.connection.bulkUpdate({})); // missing both connected_user_ids and disconnected_user_ids
// -- happy path
expectAssignable<Parameters<typeof web.apps.user.connection.bulkUpdate>>([
  {
    connected_user_ids: ['U1234'],
  },
]);
expectAssignable<Parameters<typeof web.apps.user.connection.bulkUpdate>>([
  {
    disconnected_user_ids: ['U5678'],
  },
]);
expectAssignable<Parameters<typeof web.apps.user.connection.bulkUpdate>>([
  {
    connected_user_ids: ['U1234'],
    disconnected_user_ids: ['U5678'],
  },
]);

// apps.user.connection.requestAuth
// -- sad path
expectError(web.apps.user.connection.requestAuth()); // lacking argument
expectError(web.apps.user.connection.requestAuth({})); // empty argument
expectError(
  web.apps.user.connection.requestAuth({
    primary_provider: { value: 'github', name: { type: 'plain_text', text: 'GitHub' }, is_connected: false }, // missing trigger_id or user_id
  }),
);
expectError(
  web.apps.user.connection.requestAuth({
    user_id: 'U1234', // missing primary_provider
  }),
);
expectError(
  web.apps.user.connection.requestAuth({
    user_id: 'U1234',
    primary_provider: { name: { type: 'plain_text', text: 'GitHub' }, is_connected: false }, // missing value
  }),
);
expectError(
  web.apps.user.connection.requestAuth({
    user_id: 'U1234',
    primary_provider: { value: 'github', is_connected: false }, // missing name
  }),
);
expectError(
  web.apps.user.connection.requestAuth({
    user_id: 'U1234',
    primary_provider: { value: 'github', name: { type: 'plain_text', text: 'GitHub' } }, // missing is_connected
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.user.connection.requestAuth>>([
  {
    trigger_id: '1234567890.1234567890.abcdef0123456789',
    primary_provider: {
      value: 'github',
      name: { type: 'plain_text', text: 'GitHub' },
      is_connected: true,
      description: { type: 'plain_text', text: 'Link pull requests to conversations' },
      icon_url: 'https://example.com/icon.png',
      auth_url: 'https://example.com/oauth',
      disconnect_url: 'https://example.com/disconnect',
      connected_identity: { type: 'plain_text', text: 'octocat' },
      connected_context: { type: 'plain_text', text: 'Acme Inc.' },
      accessory: {
        type: 'overflow',
        action_id: 'provider-menu',
        options: [
          { text: { type: 'plain_text', text: 'Switch accounts' }, value: 'switch' },
          { text: { type: 'plain_text', text: 'Disconnect' }, value: 'disconnect' },
        ],
      },
    },
  },
]);
expectAssignable<Parameters<typeof web.apps.user.connection.requestAuth>>([
  {
    user_id: 'U1234',
    primary_provider: { value: 'github', name: { type: 'plain_text', text: 'GitHub' }, is_connected: false },
  },
]);

// apps.user.connection.update
// -- sad path
expectError(web.apps.user.connection.update()); // lacking argument
expectError(web.apps.user.connection.update({})); // empty argument
expectError(
  web.apps.user.connection.update({
    user_id: 'U1234', // missing status
  }),
);
expectError(
  web.apps.user.connection.update({
    status: 'connected', // missing user_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.user.connection.update>>([
  {
    user_id: 'U1234',
    status: 'connected',
  },
]);
expectAssignable<Parameters<typeof web.apps.user.connection.update>>([
  {
    user_id: 'U1234',
    status: 'disconnected',
  },
]);

// apps.uninstall
// -- sad path
expectError(web.apps.uninstall()); // lacking argument
expectError(web.apps.uninstall({})); // empty argument
expectError(
  web.apps.uninstall({
    client_id: '1234.56', // missing client_secret
  }),
);
expectError(
  web.apps.uninstall({
    client_secret: '1234.56', // missing client_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.apps.uninstall>>([
  {
    client_id: '1234.56',
    client_secret: 'ABC123',
  },
]);
expectAssignable<Parameters<typeof web.apps.uninstall>>([
  {
    token: 'xoxb-example',
    client_id: '1234.56',
    client_secret: 'ABC123',
  },
]);
