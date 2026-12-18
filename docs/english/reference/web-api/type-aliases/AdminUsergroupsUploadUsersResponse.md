[@slack/web-api](../index.md) / AdminUsergroupsUploadUsersResponse

# Type Alias: AdminUsergroupsUploadUsersResponse

```ts
type AdminUsergroupsUploadUsersResponse = WebAPICallResult & object;
```

Defined in: [packages/web-api/src/types/response/AdminUsergroupsUploadUsersResponse.ts:11](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/response/AdminUsergroupsUploadUsersResponse.ts#L11)

## Type Declaration

### error?

```ts
error?: string;
```

### invalid\_users?

```ts
invalid_users?: InvalidUser[];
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

### response\_metadata?

```ts
response_metadata?: ResponseMetadata;
```

### successful\_user\_count?

```ts
successful_user_count?: number;
```

### warning?

```ts
warning?: string;
```
