[@slack/web-api](../index.md) / OauthV2UserAccessResponse

# Type Alias: OauthV2UserAccessResponse

```ts
type OauthV2UserAccessResponse = WebAPICallResult & object;
```

Defined in: [packages/web-api/src/types/response/OauthV2UserAccessResponse.ts:11](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/response/OauthV2UserAccessResponse.ts#L11)

## Type Declaration

### access\_token?

```ts
access_token?: string;
```

### app\_id?

```ts
app_id?: string;
```

### enterprise?

```ts
enterprise?: Enterprise;
```

### error?

```ts
error?: string;
```

### expires\_in?

```ts
expires_in?: number;
```

### is\_enterprise\_install?

```ts
is_enterprise_install?: boolean;
```

### needed?

```ts
needed?: string;
```

### ok?

```ts
ok?: boolean;
```

### provided?

```ts
provided?: string;
```

### refresh\_token?

```ts
refresh_token?: string;
```

### scope?

```ts
scope?: string;
```

### team?

```ts
team?: Enterprise;
```

### token\_type?

```ts
token_type?: string;
```

### user\_id?

```ts
user_id?: string;
```

### warning?

```ts
warning?: string;
```
