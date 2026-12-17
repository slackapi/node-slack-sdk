[@slack/web-api](../index.md) / AppsAuthExternalGetArguments

# Interface: AppsAuthExternalGetArguments

Defined in: [packages/web-api/src/types/request/apps.ts:20](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L20)

## Extends

- `TokenOverridable`

## Properties

### external\_token\_id

```ts
external_token_id: string;
```

Defined in: [packages/web-api/src/types/request/apps.ts:22](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L22)

#### Description

The id of the token you want to get the token for

***

### force\_refresh?

```ts
force_refresh?: boolean;
```

Defined in: [packages/web-api/src/types/request/apps.ts:24](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/apps.ts#L24)

#### Description

Always refresh existing token before returning even when the token has not expired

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
