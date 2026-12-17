[@slack/web-api](../index.md) / TodosCreateArguments

# Interface: TodosCreateArguments

Defined in: [packages/web-api/src/types/request/todos.ts:6](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L6)

## Extends

- `TokenOverridable`

## Properties

### channel\_id?

```ts
channel_id?: string;
```

Defined in: [packages/web-api/src/types/request/todos.ts:23](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L23)

#### Description

Channel of the source message. Provide together with message_ts to create a message-sourced to-do;
omit both for a free-text to-do.

***

### date\_due?

```ts
date_due?: number;
```

Defined in: [packages/web-api/src/types/request/todos.ts:18](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L18)

#### Description

When the to-do is due, as a Unix timestamp in seconds. Omit to create a to-do with no due date.
Timestamps below 2 are reserved internally and are rejected, and so are timestamps above 4294967295 (a timestamp
in milliseconds, usually).

***

### message\_ts?

```ts
message_ts?: string;
```

Defined in: [packages/web-api/src/types/request/todos.ts:28](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L28)

#### Description

Timestamp of the source message. Provide together with `channel_id`; passing only one of the two
returns `invalid_arguments`.

***

### title?

```ts
title?: string;
```

Defined in: [packages/web-api/src/types/request/todos.ts:12](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L12)

#### Description

Plain-text title for the to-do, between 1 and 500 characters. Required for a free-text to-do.
Optional for a message-sourced to-do (`channel_id` + `message_ts`), whose title is the source message's preview
text; a `title` passed with one is ignored.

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
