[@slack/web-api](../index.md) / AppsUserConnectionUpdateArguments

# Interface: AppsUserConnectionUpdateArguments

Defined in: [packages/web-api/src/types/request/apps.ts:131](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L131)

## Extends

- `TokenOverridable`

## Properties

### status

```ts
status: string;
```

Defined in: [packages/web-api/src/types/request/apps.ts:135](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L135)

#### Description

The connection status value to assign to the user. `connected` or `disconnected`.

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

### user\_id

```ts
user_id: string;
```

Defined in: [packages/web-api/src/types/request/apps.ts:133](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L133)

#### Description

The identifier for the user receiving the status update.
