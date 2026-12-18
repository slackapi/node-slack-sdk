[@slack/web-api](../index.md) / AdminUsergroupsRemoveTeamsArguments

# Interface: AdminUsergroupsRemoveTeamsArguments

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:75](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L75)

## Extends

- `TokenOverridable`

## Properties

### team\_ids

```ts
team_ids: string | string[];
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:82](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L82)

#### Description

A comma separated list of encoded team (workspace) IDs. Each workspace MUST belong to the organization
associated with the token.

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

### usergroup\_id

```ts
usergroup_id: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:77](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L77)

#### Description

An encoded usergroup (IDP Group) ID.
