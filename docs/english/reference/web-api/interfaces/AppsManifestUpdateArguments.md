[@slack/web-api](../index.md) / AppsManifestUpdateArguments

# Interface: AppsManifestUpdateArguments

Defined in: [packages/web-api/src/types/request/apps.ts:178](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L178)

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

### manifest

```ts
manifest: Manifest;
```

Defined in: [packages/web-api/src/types/request/apps.ts:179](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L179)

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
