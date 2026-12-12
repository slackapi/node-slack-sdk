[@slack/web-api](../index.md) / AppsCollaboratorsListArguments

# Interface: AppsCollaboratorsListArguments

Defined in: [packages/web-api/src/types/request/apps.ts:34](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L34)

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

### cursor?

```ts
cursor?: string;
```

Defined in: [packages/web-api/src/types/request/apps.ts:38](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L38)

#### Description

Set `cursor` to `next_cursor` returned by the previous call to list items in the next page.

***

### limit?

```ts
limit?: number;
```

Defined in: [packages/web-api/src/types/request/apps.ts:42](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L42)

#### Description

The maximum number of items to return. Must be between 1 - 1000 both inclusive. Default is `100`.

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
