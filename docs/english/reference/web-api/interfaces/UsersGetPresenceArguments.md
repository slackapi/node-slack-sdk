[@slack/web-api](../index.md) / UsersGetPresenceArguments

# Interface: UsersGetPresenceArguments

Defined in: [packages/web-api/src/types/request/users.ts:32](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L32)

## Extends

- `TokenOverridable`

## Properties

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

### user?

```ts
user?: string;
```

Defined in: [packages/web-api/src/types/request/users.ts:34](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L34)

#### Description

User to get presence info on. Defaults to the authed user.
