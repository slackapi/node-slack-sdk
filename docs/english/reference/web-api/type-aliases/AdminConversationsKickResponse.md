[@slack/web-api](../index.md) / AdminConversationsKickResponse

# Type Alias: AdminConversationsKickResponse

```ts
type AdminConversationsKickResponse = WebAPICallResult & object;
```

Defined in: [packages/web-api/src/types/response/AdminConversationsKickResponse.ts:11](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/response/AdminConversationsKickResponse.ts#L11)

## Type Declaration

### error?

```ts
error?: string;
```

### failed\_user\_ids?

```ts
failed_user_ids?: FailedUserid[];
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

### removed\_user\_ids?

```ts
removed_user_ids?: string[];
```

### response\_metadata?

```ts
response_metadata?: ResponseMetadata;
```

### warning?

```ts
warning?: string;
```
