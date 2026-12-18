[@slack/web-api](../index.md) / AdminAppsPermissionsSetArguments

# Type Alias: AdminAppsPermissionsSetArguments

```ts
type AdminAppsPermissionsSetArguments = TokenOverridable & object & (
  | object & AdminAppsPermissionsSetChannelRestriction
  | object & (
  | AdminAppsPermissionsSetEntities & object
  | AdminAppsPermissionsSetEntities & object) & AdminAppsPermissionsSetChannelRestriction
  | {
  channel_ids?: never;
  channel_restriction_mode?: never;
  permission_type: "no_one";
  user_ids?: never;
  usergroup_ids?: never;
});
```

Defined in: [packages/web-api/src/types/request/admin/apps.ts:196](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L196)

## Type Declaration

### app\_id

```ts
app_id: string;
```

#### Description

Encoded ID of the app
