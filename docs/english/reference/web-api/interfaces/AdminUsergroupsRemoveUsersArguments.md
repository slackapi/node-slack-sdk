[@slack/web-api](../index.md) / AdminUsergroupsRemoveUsersArguments

# Interface: AdminUsergroupsRemoveUsersArguments

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:86](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L86)

## Extends

- `TokenOverridable`

## Properties

### id

```ts
id: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:88](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L88)

#### Description

ID of the usergroup to remove users from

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

### users

```ts
users: string | string[];
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:93](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L93)

#### Description

The encoded user IDs to remove from the usergroup, provided as a JSON array or a comma-separated
string.
