[@slack/web-api](../index.md) / AdminUsersGetExpirationArguments

# Interface: AdminUsersGetExpirationArguments

Defined in: [packages/web-api/src/types/request/admin/users.ts:82](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L82)

## Extends

- `TokenOverridable`

## Properties

### target\_team?

```ts
target_team?: string;
```

Defined in: [packages/web-api/src/types/request/admin/users.ts:88](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L88)

#### Description

If an org token is passed in and this team is on the org, it will operate on the workspace level
on the specified team. Otherwise it will operate on the org or team in context.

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

Defined in: [packages/web-api/src/types/request/admin/users.ts:84](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L84)

#### Description

The ID of the guest user to get the expiration for.
