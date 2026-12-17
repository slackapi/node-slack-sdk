[@slack/web-api](../index.md) / AppsManagedTeamAccessRevokeArguments

# Interface: AppsManagedTeamAccessRevokeArguments

Defined in: [packages/web-api/src/types/request/apps.ts:83](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L83)

## Extends

- `TokenOverridable`

## Properties

### app\_id

```ts
app_id: string;
```

Defined in: [packages/web-api/src/types/request/apps.ts:88](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L88)

#### Description

Encoded ID of the managed app to revoke workspace access from. Must be an app the calling manager app
manages.

***

### exclude\_future\_workspaces?

```ts
exclude_future_workspaces?: boolean;
```

Defined in: [packages/web-api/src/types/request/apps.ts:102](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L102)

#### Description

Set to `true` to also stop the app being granted automatically on workspaces created later. An
org-wide `apps.managedInstall` marks the app for that, and revoking workspaces does not undo it, so an app revoked
everywhere otherwise comes back on the next workspace the org creates. Applied before any grant is removed, so a
failed request leaves the app's current grants untouched and is safe to retry.

***

### team\_ids

```ts
team_ids: [string, ...string[]];
```

Defined in: [packages/web-api/src/types/request/apps.ts:95](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L95)

#### Description

The workspaces to revoke the app's access on. Workspace IDs only: an enterprise ID is rejected, so
this method can never revoke the app across the whole org, and it never clears the org-wide install or the setting
that grants workspaces created later. A workspace the app has no grant on is accepted and ignored, so the same
request can safely be sent again.

***

### token?

```ts
token?: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:43](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L43)

#### Description

Overridable authentication token bearing required scopes.

#### Inherited from

`TokenOverridable.token`
