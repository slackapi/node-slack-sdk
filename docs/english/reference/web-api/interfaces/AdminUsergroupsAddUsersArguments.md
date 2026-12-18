[@slack/web-api](../index.md) / AdminUsergroupsAddUsersArguments

# Interface: AdminUsergroupsAddUsersArguments

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:35](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L35)

## Extends

- `TokenOverridable`

## Properties

### id

```ts
id: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:37](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L37)

#### Description

ID of the usergroup to add users to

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

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:41](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L41)

#### Description

The encoded user IDs to add to the usergroup, provided as a JSON array or a comma-separated string.
