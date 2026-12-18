[@slack/web-api](../index.md) / UsersSetPresenceArguments

# Interface: UsersSetPresenceArguments

Defined in: [packages/web-api/src/types/request/users.ts:63](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L63)

## Extends

- `TokenOverridable`

## Properties

### presence

```ts
presence: "auto" | "away";
```

Defined in: [packages/web-api/src/types/request/users.ts:65](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L65)

#### Description

Either `auto` or `away`.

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
