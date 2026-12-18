[@slack/web-api](../index.md) / AdminUsergroupsUploadUsersArguments

# Interface: AdminUsergroupsUploadUsersArguments

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:114](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L114)

## Extends

- `TokenOverridable`

## Properties

### file?

```ts
file?: Buffer<ArrayBufferLike>;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:118](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L118)

#### Description

Csv of users to upload in format member id, email

***

### id

```ts
id: string;
```

Defined in: [packages/web-api/src/types/request/admin/usergroups.ts:116](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/usergroups.ts#L116)

#### Description

ID of the usergroup to upload users to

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
