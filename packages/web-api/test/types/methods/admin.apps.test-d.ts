import { expectAssignable, expectDeprecated, expectError, expectType } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// admin.apps.activities.list
// -- sad path
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.activities.list>>([{}]); // all optional args
expectAssignable<Parameters<typeof web.admin.apps.activities.list>>([]); // no arg is fine

// admin.apps.approve
// -- sad path
expectError(web.admin.apps.approve()); // lacking argument
expectError(web.admin.apps.approve({})); // empty argument
expectError(
  web.admin.apps.approve({
    app_id: 'A1234', // missing team or enterprise id
  }),
);
expectError(
  web.admin.apps.approve({
    request_id: 'R1234', // missing team or enterprise id
  }),
);
expectError(
  web.admin.apps.approve({
    team_id: 'T1234', // missing request or app id
  }),
);
expectError(
  web.admin.apps.approve({
    enterprise_id: 'E1234', // missing request or app id
  }),
);
expectError(
  web.admin.apps.approve({
    app_id: 'A1234',
    request_id: 'R1234', // missing team or enterprise id, and cant specify both app and request id
  }),
);
expectError(
  web.admin.apps.approve({
    enterprise_id: 'E1234',
    team_id: 'T1234', // missing request or app id, and canot specify both enterprise and team id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.approve>>([
  {
    app_id: 'A1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.approve>>([
  {
    app_id: 'A1234',
    enterprise_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.approve>>([
  {
    request_id: 'R1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.approve>>([
  {
    request_id: 'R1234',
    enterprise_id: 'T1234',
  },
]);

// admin.apps.approved.list
// -- sad path
expectError(web.admin.apps.approved.list()); // lacking argument
expectError(
  web.admin.apps.approved.list({
    enterprise_id: 'E1234',
    team_id: 'T1234', // cannot specify both enterprise and team id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.approved.list>>([{}]); // all args optional
expectAssignable<Parameters<typeof web.admin.apps.approved.list>>([
  {
    team_id: 'T1234', // can optionally specify team id
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.approved.list>>([
  {
    enterprise_id: 'T1234', // can optionally specify enterprise id
  },
]);

// admin.apps.clearResolution
// -- sad path
expectError(web.admin.apps.clearResolution()); // lacking argument
expectError(web.admin.apps.clearResolution({})); // empty argument
expectError(
  web.admin.apps.clearResolution({
    app_id: 'A1234', // missing team or enterprise id
  }),
);
expectError(
  web.admin.apps.clearResolution({
    enterprise_id: 'E1234', // missing app_id
  }),
);
expectError(
  web.admin.apps.clearResolution({
    team_id: 'T1234', // missing app_id
  }),
);
expectError(
  web.admin.apps.clearResolution({
    app_id: 'A1234',
    enterprise_id: 'E1234',
    team_id: 'T1234', // cannot specify both enterprise and team id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.clearResolution>>([
  {
    app_id: 'A1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.clearResolution>>([
  {
    token: 'xoxp-example',
    app_id: 'A1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.clearResolution>>([
  {
    app_id: 'A1234',
    enterprise_id: 'E1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.clearResolution>>([
  {
    token: 'xoxp-example',
    app_id: 'A1234',
    enterprise_id: 'E1234',
  },
]);

// admin.apps.config.lookup
// -- sad path
expectError(web.admin.apps.config.lookup()); // lacking argument
expectError(web.admin.apps.config.lookup({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.config.lookup>>([
  {
    app_ids: ['A1234'],
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.config.lookup>>([
  {
    app_ids: ['A1234'],
    rich_link_preview_types: ['limited_details', 'no_preview'],
  },
]);

// admin.apps.config.set
// -- sad path
expectError(web.admin.apps.config.set()); // lacking argument
expectError(web.admin.apps.config.set({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.config.set>>([
  {
    app_id: 'A1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.config.set>>([
  {
    app_id: 'A1234',
    rich_link_preview_type: 'all_details',
  },
]);

// admin.apps.mcp.servers.list
// -- sad path
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.mcp.servers.list>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.admin.apps.mcp.servers.list>>([{}]); // empty arg is fine
expectAssignable<Parameters<typeof web.admin.apps.mcp.servers.list>>([
  {
    limit: 100,
    cursor: '5c3e53d5',
  },
]);

// admin.apps.mcp.servers.permissions.list
// -- sad path
expectError(web.admin.apps.mcp.servers.permissions.list()); // lacking argument
expectError(web.admin.apps.mcp.servers.permissions.list({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.mcp.servers.permissions.list>>([
  {
    app_id: 'A0000000001',
  },
]);

// admin.apps.mcp.servers.permissions.set
// -- sad path
expectError(web.admin.apps.mcp.servers.permissions.set()); // lacking argument
expectError(web.admin.apps.mcp.servers.permissions.set({})); // empty argument
expectError(
  web.admin.apps.mcp.servers.permissions.set({
    app_id: 'A0000000001',
    server_id: 'Amcp0000000001', // missing permission_type
  }),
);
expectError(
  web.admin.apps.mcp.servers.permissions.set({
    app_id: 'A0000000001',
    server_id: 'Amcp0000000001',
    permission_type: 'someone', // invalid permission_type
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.mcp.servers.permissions.set>>([
  {
    app_id: 'A0000000001',
    server_id: 'Amcp0000000001',
    permission_type: 'everyone',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.mcp.servers.permissions.set>>([
  {
    app_id: 'A0000000001',
    server_id: 'Amcp0000000001',
    permission_type: 'named_entities',
    user_ids: ['U00000001', 'U00000002'],
    usergroup_ids: ['S00000001', 'S00000002'],
  },
]);

// admin.apps.permissions.add
// -- sad path
expectError(web.admin.apps.permissions.add()); // lacking argument
expectError(web.admin.apps.permissions.add({})); // empty argument
expectError(
  web.admin.apps.permissions.add({
    user_ids: ['U00000001'], // missing app_id
  }),
);
expectError(
  web.admin.apps.permissions.add({
    app_id: 'A0000000001', // missing user_ids, usergroup_ids or channel_ids
  }),
);
expectError(
  web.admin.apps.permissions.add({
    app_id: 'A0000000001',
    user_ids: [], // empty user_ids
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.permissions.add>>([
  {
    app_id: 'A0000000001',
    user_ids: ['U00000001', 'U00000002', 'U00000003'],
    usergroup_ids: ['S00000001', 'S00000002'],
    channel_ids: ['C00000001', 'C00000002'],
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.permissions.add>>([
  {
    app_id: 'A0000000001',
    channel_ids: ['C00000001'],
  },
]);
web.admin.apps.permissions.add({ app_id: 'A0000000001', user_ids: ['U00000001'] }).then((response) => {
  expectType<string | undefined>(response.permission_type);
  expectType<string[] | undefined>(response.user_ids);
});

// admin.apps.permissions.list
// -- sad path
expectError(web.admin.apps.permissions.list()); // lacking argument
expectError(web.admin.apps.permissions.list({})); // empty argument
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.permissions.list>>([
  {
    app_id: 'A0000000001',
  },
]);
web.admin.apps.permissions.list({ app_id: 'A0000000001' }).then((response) => {
  expectType<string | undefined>(response.permission_type);
  expectType<string[] | undefined>(response.usergroup_ids);
});

// admin.apps.permissions.remove
// -- sad path
expectError(web.admin.apps.permissions.remove()); // lacking argument
expectError(web.admin.apps.permissions.remove({})); // empty argument
expectError(
  web.admin.apps.permissions.remove({
    user_ids: ['U00000001'], // missing app_id
  }),
);
expectError(
  web.admin.apps.permissions.remove({
    app_id: 'A0000000001', // missing user_ids, usergroup_ids or channel_ids
  }),
);
expectError(
  web.admin.apps.permissions.remove({
    app_id: 'A0000000001',
    usergroup_ids: [], // empty usergroup_ids
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.permissions.remove>>([
  {
    app_id: 'A0000000001',
    user_ids: ['U00000001', 'U00000002', 'U00000003'],
    usergroup_ids: ['S00000001', 'S00000002'],
    channel_ids: ['C00000001', 'C00000002'],
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.permissions.remove>>([
  {
    app_id: 'A0000000001',
    channel_ids: ['C00000001'],
  },
]);
web.admin.apps.permissions.remove({ app_id: 'A0000000001', user_ids: ['U00000001'] }).then((response) => {
  expectType<string | undefined>(response.permission_type);
  expectType<string[] | undefined>(response.user_ids);
});

// admin.apps.permissions.set
// -- sad path
expectError(web.admin.apps.permissions.set()); // lacking argument
expectError(web.admin.apps.permissions.set({})); // empty argument
expectError(
  web.admin.apps.permissions.set({
    app_id: 'A0000000001', // missing permission_type
  }),
);
expectError(
  web.admin.apps.permissions.set({
    app_id: 'A0000000001',
    permission_type: 'someone', // invalid permission_type
  }),
);
expectError(
  web.admin.apps.permissions.set({
    app_id: 'A0000000001',
    permission_type: 'everyone',
    user_ids: ['U00000001'], // user_ids only go with named_entities or named_entities_exclude
  }),
);
expectError(
  web.admin.apps.permissions.set({
    app_id: 'A0000000001',
    permission_type: 'named_entities', // missing user_ids or usergroup_ids
  }),
);
expectError(
  web.admin.apps.permissions.set({
    app_id: 'A0000000001',
    permission_type: 'everyone',
    channel_restriction_mode: 'specific_channels', // missing channel_ids
  }),
);
expectError(
  web.admin.apps.permissions.set({
    app_id: 'A0000000001',
    permission_type: 'no_one',
    channel_restriction_mode: 'all_channels', // no channel restrictions with no_one
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.permissions.set>>([
  {
    app_id: 'A0000000001',
    permission_type: 'everyone',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.permissions.set>>([
  {
    app_id: 'A0000000001',
    permission_type: 'no_one',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.permissions.set>>([
  {
    app_id: 'A0000000001',
    permission_type: 'named_entities',
    user_ids: ['U00000001', 'U00000002', 'U00000003'],
    usergroup_ids: ['S00000001', 'S00000002'],
    channel_restriction_mode: 'specific_channels',
    channel_ids: ['C00000001', 'C00000002'],
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.permissions.set>>([
  {
    app_id: 'A0000000001',
    permission_type: 'named_entities_exclude',
    usergroup_ids: ['S00000001'],
    channel_restriction_mode: 'all_channels',
  },
]);
web.admin.apps.permissions.set({ app_id: 'A0000000001', permission_type: 'everyone' }).then((response) => {
  expectType<string | undefined>(response.permission_type);
  expectType<string | undefined>(response.channel_restriction_mode);
});

// admin.apps.requests.cancel
// -- sad path
expectError(web.admin.apps.requests.cancel()); // lacking argument
expectError(web.admin.apps.requests.cancel({})); // empty argument
expectError(
  web.admin.apps.requests.cancel({
    request_id: 'A1234', // missing team or enterprise id
  }),
);
expectError(
  web.admin.apps.requests.cancel({
    enterprise_id: 'E1234', // missing request_id
  }),
);
expectError(
  web.admin.apps.requests.cancel({
    team_id: 'T1234', // missing request_id
  }),
);
expectError(
  web.admin.apps.requests.cancel({
    request_id: 'A1234',
    enterprise_id: 'E1234',
    team_id: 'T1234', // cannot specify both enterprise and team id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.requests.cancel>>([
  {
    request_id: 'A1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.requests.cancel>>([
  {
    request_id: 'A1234',
    enterprise_id: 'E1234',
  },
]);

// admin.apps.requests.list
// -- sad path
expectError(web.admin.apps.requests.list()); // lacking argument
expectError(web.admin.apps.requests.list({})); // empty argument
expectError(
  web.admin.apps.requests.list({
    enterprise_id: 'E1234',
    team_id: 'T1234', // cannot specify both enterprise and team id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.requests.list>>([
  {
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.requests.list>>([
  {
    enterprise_id: 'E1234',
  },
]);

// admin.apps.restrict
// -- sad path
expectError(web.admin.apps.restrict()); // lacking argument
expectError(web.admin.apps.restrict({})); // empty argument
expectError(
  web.admin.apps.restrict({
    app_id: 'A1234', // missing team or enterprise id
  }),
);
expectError(
  web.admin.apps.restrict({
    request_id: 'R1234', // missing team or enterprise id
  }),
);
expectError(
  web.admin.apps.restrict({
    team_id: 'T1234', // missing request or app id
  }),
);
expectError(
  web.admin.apps.restrict({
    enterprise_id: 'E1234', // missing request or app id
  }),
);
expectError(
  web.admin.apps.restrict({
    app_id: 'A1234',
    request_id: 'R1234', // missing team or enterprise id, and cant specify both app and request id
  }),
);
expectError(
  web.admin.apps.restrict({
    enterprise_id: 'E1234',
    team_id: 'T1234', // missing request or app id, and canot specify both enterprise and team id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.restrict>>([
  {
    app_id: 'A1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.restrict>>([
  {
    app_id: 'A1234',
    enterprise_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.restrict>>([
  {
    request_id: 'R1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.restrict>>([
  {
    request_id: 'R1234',
    enterprise_id: 'T1234',
  },
]);

// admin.apps.restricted.list
// -- sad path
expectError(web.admin.apps.restricted.list()); // lacking argument
expectError(web.admin.apps.restricted.list({})); // empty argument
expectError(
  web.admin.apps.restricted.list({
    enterprise_id: 'E1234',
    team_id: 'T1234', // cannot specify both enterprise and team id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.restricted.list>>([
  {
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.restricted.list>>([
  {
    enterprise_id: 'E1234',
  },
]);

// admin.apps.uninstall
// -- sad path
expectError(web.admin.apps.uninstall()); // lacking argument
expectError(web.admin.apps.uninstall({})); // empty argument
expectError(
  web.admin.apps.uninstall({
    app_id: 'A1234', // missing team or enterprise id
  }),
);
expectError(
  web.admin.apps.uninstall({
    enterprise_id: 'E1234', // missing app_id
  }),
);
expectError(
  web.admin.apps.uninstall({
    team_id: 'T1234', // missing app_id
  }),
);
expectError(
  web.admin.apps.uninstall({
    app_id: 'A1234',
    enterprise_id: 'E1234',
    team_id: 'T1234', // cannot specify both enterprise and team id
  }),
);
expectError(
  web.admin.apps.uninstall({
    app_id: 'A1234',
    enterprise_id: 'E1234',
    team_ids: 'T1234,T5678', // cannot specify both enterprise and team ids
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.apps.uninstall>>([
  {
    app_id: 'A1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.uninstall>>([
  {
    app_id: 'A1234',
    team_ids: 'T1234,T5678',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.uninstall>>([
  {
    app_id: 'A1234',
    team_id: 'T1234',
    team_ids: 'T1234,T5678',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.uninstall>>([
  {
    token: 'xoxp-example',
    app_id: 'A1234',
    team_id: 'T1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.uninstall>>([
  {
    app_id: 'A1234',
    enterprise_id: 'E1234',
  },
]);
expectAssignable<Parameters<typeof web.admin.apps.uninstall>>([
  {
    token: 'xoxp-example',
    app_id: 'A1234',
    enterprise_id: 'E1234',
  },
]);
declare const uninstallArguments: Parameters<typeof web.admin.apps.uninstall>[0];
expectType<string | undefined>(uninstallArguments.enterprise_id);
expectType<string | undefined>(uninstallArguments.team_id);
expectType<string | undefined>(uninstallArguments.team_ids);
expectDeprecated(uninstallArguments.team_id);
