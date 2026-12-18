[@slack/web-api](../index.md) / UsergroupsUsersUpdateArguments

# Interface: UsergroupsUsersUpdateArguments

Defined in: [packages/web-api/src/types/request/usergroups.ts:68](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L68)

## Extends

- `TokenOverridable`
- `OptionalTeamAssignable`
- `UsergroupsIncludeCount`

## Properties

### additional\_channels?

```ts
additional_channels?: string;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:83](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L83)

#### Description

A comma separated string of encoded channel IDs for which the User Group can custom add usergroup
members too.

***

### include\_count?

```ts
include_count?: boolean;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:6](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L6)

#### Description

Include the number of users in each User Group.

#### Inherited from

`UsergroupsIncludeCount.include_count`

***

### is\_shared?

```ts
is_shared?: boolean;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:85](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L85)

#### Description

Boolean to identify if the API is getting called when a shared section is getting shared

***

### team\_id?

```ts
team_id?: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:70](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L70)

#### Description

If using an org token, `team_id` is required.

#### Inherited from

`OptionalTeamAssignable.team_id`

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

### usergroup

```ts
usergroup: string;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:73](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L73)

#### Description

The encoded ID of the User Group to update users for.

***

### users

```ts
users: string;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:78](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L78)

#### Description

A comma separated string of encoded user IDs that represent the entire list of users for
the User Group.
