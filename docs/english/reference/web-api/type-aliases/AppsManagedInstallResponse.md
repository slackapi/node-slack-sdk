[@slack/web-api](../index.md) / AppsManagedInstallResponse

# Type Alias: AppsManagedInstallResponse

```ts
type AppsManagedInstallResponse = WebAPICallResult & object;
```

Defined in: [packages/web-api/src/types/response/AppsManagedInstallResponse.ts:11](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/response/AppsManagedInstallResponse.ts#L11)

## Type Declaration

### api\_access\_tokens?

```ts
api_access_tokens?: ApiAccessTokens;
```

### app\_id?

```ts
app_id?: string;
```

### error?

```ts
error?: string;
```

### errors?

```ts
errors?: Error[];
```

### needed?

```ts
needed?: string;
```

### oauth\_authorize\_url?

```ts
oauth_authorize_url?: string;
```

### ok?

```ts
ok?: boolean;
```

### provided?

```ts
provided?: string;
```

### request\_id?

```ts
request_id?: string;
```

### response\_metadata?

```ts
response_metadata?: ResponseMetadata;
```

### team\_id?

```ts
team_id?: string;
```

### team\_ids?

```ts
team_ids?: string[];
```

### warning?

```ts
warning?: string;
```
