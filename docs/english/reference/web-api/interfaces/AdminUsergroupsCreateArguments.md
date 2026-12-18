[@slack/web-api](../index.md) / AdminUsergroupsCreateArguments

# Interface: AdminUsergroupsCreateArguments

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:45](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L45)

## Extends

- `TokenOverridable`

## Properties

### handle?

```ts
handle?: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:49](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L49)

#### Description

Optional handle used to mention the usergroup in channel, must be unique

***

### is\_visible?

```ts
is_visible?: boolean;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:56](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L56)

#### Description

Configure whether or not this usergroup should be visible in the client. On an Enterprise+ workspace
usergroups are always visible, so `false` is rejected with `restricted_action`.

***

### name

```ts
name: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:47](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L47)

#### Description

Unique name for the usergroup

***

### purpose?

```ts
purpose?: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:51](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L51)

#### Description

Optional purpose that describes what the usergroup is about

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
