[@slack/web-api](../index.md) / ConversationsInviteSharedArguments

# Type Alias: ConversationsInviteSharedArguments

```ts
type ConversationsInviteSharedArguments = Channel & TokenOverridable & (Emails | UserIDs) & object;
```

Defined in: [packages/web-api/src/types/request/conversations.ts:118](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L118)

## Type Declaration

### external\_limited?

```ts
external_limited?: boolean;
```

#### Description

Optional boolean on whether invite is to an external limited member. Defaults to `true`.
