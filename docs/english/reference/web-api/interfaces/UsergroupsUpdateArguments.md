[@slack/web-api](../index.md) / UsergroupsUpdateArguments

# Interface: UsergroupsUpdateArguments

Defined in: [packages/web-api/src/types/request/usergroups.ts:53](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L53)

## Extends

- `TokenOverridable`
- `OptionalTeamAssignable`
- `Partial`\<[`UsergroupsCreateArguments`](UsergroupsCreateArguments.md)\>

## Properties

### additional\_channels?

```ts
additional_channels?: string;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:17](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L17)

#### Description

A comma separated string of encoded channel IDs for which the User Group can custom add usergroup
members too.

#### Inherited from

[`UsergroupsCreateArguments`](UsergroupsCreateArguments.md).[`additional_channels`](UsergroupsCreateArguments.md#additional_channels)

***

### channels?

```ts
channels?: string;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:19](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L19)

#### Description

A comma separated string of encoded channel IDs for which the User Group uses as a default.

#### Inherited from

[`UsergroupsCreateArguments`](UsergroupsCreateArguments.md).[`channels`](UsergroupsCreateArguments.md#channels)

***

### description?

```ts
description?: string;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:21](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L21)

#### Description

A short description of the User Group.

#### Inherited from

[`UsergroupsCreateArguments`](UsergroupsCreateArguments.md).[`description`](UsergroupsCreateArguments.md#description)

***

### enable\_section?

```ts
enable_section?: boolean;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:26](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L26)

#### Description

Configure this user group to show as a sidebar section for all group members. Note: Only relevant if
group has 1 or more default channels added.

#### Inherited from

[`UsergroupsCreateArguments`](UsergroupsCreateArguments.md).[`enable_section`](UsergroupsCreateArguments.md#enable_section)

***

### handle?

```ts
handle?: string;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:28](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L28)

#### Description

A mention handle. Must be unique among channels, users and User Groups.

#### Inherited from

[`UsergroupsCreateArguments`](UsergroupsCreateArguments.md).[`handle`](UsergroupsCreateArguments.md#handle)

***

### include\_count?

```ts
include_count?: boolean;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:6](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L6)

#### Description

Include the number of users in each User Group.

#### Inherited from

[`UsergroupsCreateArguments`](UsergroupsCreateArguments.md).[`include_count`](UsergroupsCreateArguments.md#include_count)

***

### name?

```ts
name?: string;
```

Defined in: [packages/web-api/src/types/request/usergroups.ts:12](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L12)

#### Description

A name for the User Group. Must be unique among User Groups.

#### Inherited from

[`UsergroupsCreateArguments`](UsergroupsCreateArguments.md).[`name`](UsergroupsCreateArguments.md#name)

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

Defined in: [packages/web-api/src/types/request/usergroups.ts:58](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/usergroups.ts#L58)

#### Description

The encoded ID of the User Group to update.
