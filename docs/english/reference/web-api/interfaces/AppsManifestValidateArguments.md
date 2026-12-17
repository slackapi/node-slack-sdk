[@slack/web-api](../index.md) / AppsManifestValidateArguments

# Interface: AppsManifestValidateArguments

Defined in: [packages/web-api/src/types/request/apps.ts:183](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L183)

## Extends

- `Partial`\<`AppID`\>
- `TokenOverridable`

## Properties

### app\_id?

```ts
app_id?: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:101](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L101)

#### Description

The ID of the app.

#### Inherited from

[`AdminAppsConfigSetArguments`](AdminAppsConfigSetArguments.md).[`app_id`](AdminAppsConfigSetArguments.md#app_id)

***

### manifest

```ts
manifest: Manifest;
```

Defined in: [packages/web-api/src/types/request/apps.ts:184](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L184)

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
