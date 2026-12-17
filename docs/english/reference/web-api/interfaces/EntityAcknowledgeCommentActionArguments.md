[@slack/web-api](../index.md) / EntityAcknowledgeCommentActionArguments

# Interface: EntityAcknowledgeCommentActionArguments

Defined in: [packages/web-api/src/types/request/entity.ts:65](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L65)

## Extends

- `TokenOverridable`

## Properties

### comment?

```ts
comment?: EntityComment;
```

Defined in: [packages/web-api/src/types/request/entity.ts:73](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L73)

#### Description

The full comment data. Required for edit and post actions. See the
[comment schema](https://docs.slack.dev/messaging/work-objects-comments#entity-present-comments-method)
for the full list of properties.

***

### error?

```ts
error?: string;
```

Defined in: [packages/web-api/src/types/request/entity.ts:78](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L78)

#### Description

Error message if the action failed in the app. When present, signals that the mutation could not be
completed.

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

***

### trigger\_id

```ts
trigger_id: string;
```

Defined in: [packages/web-api/src/types/request/entity.ts:67](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L67)

#### Description

A reference to the original user action that initiated the comment mutation.
