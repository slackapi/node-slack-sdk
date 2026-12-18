[@slack/web-api](../index.md) / AdminUsersAccessResumeArguments

# Interface: AdminUsersAccessResumeArguments

Defined in: [packages/web-api/src/types/request/admin/users.ts:67](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L67)

## Extends

- `UserAccessChange`
- `TokenOverridable`

## Properties

### reason?

```ts
reason?: string;
```

Defined in: [packages/web-api/src/types/request/admin/users.ts:37](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L37)

#### Description

Optional explanation for the access change.

#### Inherited from

`UserAccessChange.reason`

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

### user\_ids

```ts
user_ids: [string, ...string[]];
```

Defined in: [packages/web-api/src/types/request/admin/users.ts:35](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/users.ts#L35)

#### Description

IDs of frontline members in the authenticated organization. Valid users are queued; rejected IDs are
returned in invalid_users.

#### Inherited from

`UserAccessChange.user_ids`
