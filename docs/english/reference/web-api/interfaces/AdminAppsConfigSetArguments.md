[@slack/web-api](../index.md) / AdminAppsConfigSetArguments

# Interface: AdminAppsConfigSetArguments

Defined in: [packages/web-api/src/types/request/admin/apps.ts:87](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L87)

## Extends

- `AppID`
- `TokenOverridable`

## Properties

### app\_id

```ts
app_id: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:101](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L101)

#### Description

The ID of the app.

#### Inherited from

`AppID.app_id`

***

### domain\_restrictions?

```ts
domain_restrictions?: object;
```

Defined in: [packages/web-api/src/types/request/admin/apps.ts:89](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L89)

#### emails?

```ts
emails?: string[];
```

##### Description

Sets emails for connector authorization.

#### urls?

```ts
urls?: string[];
```

##### Description

Sets allowed URLs for the app.

#### Description

Domain restrictions for the app.

***

### rich\_link\_preview\_type?

```ts
rich_link_preview_type?: 
  | "all_details"
  | "limited_details"
  | "no_preview"
  | "default_to_global_setting";
```

Defined in: [packages/web-api/src/types/request/admin/apps.ts:96](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L96)

#### Description

Indicates the app-level override for rich link preview. Unsupported for free teams.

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

***

### workflow\_auth\_strategy?

```ts
workflow_auth_strategy?: "builder_choice" | "end_user_only";
```

Defined in: [packages/web-api/src/types/request/admin/apps.ts:98](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L98)

#### Description

The workflow auth permission.
