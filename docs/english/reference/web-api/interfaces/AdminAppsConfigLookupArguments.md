[@slack/web-api](../index.md) / AdminAppsConfigLookupArguments

# Interface: AdminAppsConfigLookupArguments

Defined in: [packages/web-api/src/types/request/admin/apps.ts:79](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L79)

## Extends

- `TokenOverridable`

## Properties

### app\_ids

```ts
app_ids: string[];
```

Defined in: [packages/web-api/src/types/request/admin/apps.ts:81](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L81)

#### Description

An array of app IDs to get app configs for.

***

### rich\_link\_preview\_types?

```ts
rich_link_preview_types?: (
  | "all_details"
  | "limited_details"
  | "no_preview"
  | "default_to_global_setting")[];
```

Defined in: [packages/web-api/src/types/request/admin/apps.ts:83](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L83)

#### Description

return apps with the corresponding rich link preview layouts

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
