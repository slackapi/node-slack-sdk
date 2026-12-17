[@slack/web-api](../index.md) / OAuthV2BeginShortTokenRotationArguments

# Interface: OAuthV2BeginShortTokenRotationArguments

Defined in: [packages/web-api/src/types/request/oauth.ts:15](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L15)

## Properties

### client\_id

```ts
client_id: string;
```

Defined in: [packages/web-api/src/types/request/oauth.ts:17](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L17)

#### Description

Issued when you created your application. Must be the app the token being rotated was issued to.

***

### client\_secret

```ts
client_secret: string;
```

Defined in: [packages/web-api/src/types/request/oauth.ts:19](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L19)

#### Description

Issued when you created your application.

***

### token

```ts
token: string;
```

Defined in: [packages/web-api/src/types/request/oauth.ts:21](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L21)

#### Description

The xoxp token being rotated.
