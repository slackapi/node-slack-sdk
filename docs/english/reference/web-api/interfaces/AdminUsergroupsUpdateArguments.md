[@slack/web-api](../index.md) / AdminUsergroupsUpdateArguments

# Interface: AdminUsergroupsUpdateArguments

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:97](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L97)

## Extends

- `TokenOverridable`

## Properties

### description?

```ts
description?: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:105](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L105)

#### Description

The usergroup's purpose or description.

***

### handle?

```ts
handle?: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:103](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L103)

#### Description

The handle used for mentioning the group in a channel, must be unique.

***

### id

```ts
id: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:99](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L99)

#### Description

ID of the usergroup to update

***

### is\_visible?

```ts
is_visible?: boolean;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:110](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L110)

#### Description

Configure whether or not this usergroup should be visible in the client. On an Enterprise+ workspace
usergroups are always visible, so `false` is rejected with `restricted_action`.

***

### name?

```ts
name?: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:101](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L101)

#### Description

The name of the group.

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
