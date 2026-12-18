[@slack/web-api](../index.md) / AdminUsersSessionInvalidateArguments

# Interface: AdminUsersSessionInvalidateArguments

Defined in: [packages/web-api/src/types/request/admin/users.ts:144](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L144)

## Extends

- `TokenOverridable`

## Properties

### session\_id

```ts
session_id: string;
```

Defined in: [packages/web-api/src/types/request/admin/users.ts:146](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L146)

#### Description

ID of the session to invalidate.

***

### ~~team\_id?~~

```ts
team_id?: string;
```

Defined in: [packages/web-api/src/types/request/admin/users.ts:148](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L148)

#### Deprecated

No longer listed in the method reference. Use `user_id` instead.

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

### user\_id?

```ts
user_id?: string;
```

Defined in: [packages/web-api/src/types/request/admin/users.ts:150](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L150)

#### Description

ID of the user that the session belongs to.
