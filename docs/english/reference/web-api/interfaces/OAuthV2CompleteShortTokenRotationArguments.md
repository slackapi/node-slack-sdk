[@slack/web-api](../index.md) / OAuthV2CompleteShortTokenRotationArguments

# Interface: OAuthV2CompleteShortTokenRotationArguments

Defined in: [packages/web-api/src/types/request/oauth.ts:24](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L24)

## Properties

### client\_id

```ts
client_id: string;
```

Defined in: [packages/web-api/src/types/request/oauth.ts:26](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L26)

#### Description

Issued when you created your application. Must be the app the token being rotated was issued to.

***

### client\_secret

```ts
client_secret: string;
```

Defined in: [packages/web-api/src/types/request/oauth.ts:28](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L28)

#### Description

Issued when you created your application.

***

### new\_token

```ts
new_token: string;
```

Defined in: [packages/web-api/src/types/request/oauth.ts:35](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L35)

#### Description

The new xoxp token returned by oauth.v2.beginShortTokenRotation.

***

### token

```ts
token: string;
```

Defined in: [packages/web-api/src/types/request/oauth.ts:33](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/oauth.ts#L33)

#### Description

The original short xoxp token being rotated (the one passed to oauth.v2.beginShortTokenRotation).
Authenticates the request.
