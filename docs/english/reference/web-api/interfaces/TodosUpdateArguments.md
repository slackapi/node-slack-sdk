[@slack/web-api](../index.md) / TodosUpdateArguments

# Interface: TodosUpdateArguments

Defined in: [packages/web-api/src/types/request/todos.ts:51](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L51)

## Extends

- `TokenOverridable`

## Properties

### date\_due?

```ts
date_due?: number;
```

Defined in: [packages/web-api/src/types/request/todos.ts:70](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L70)

#### Description

New due date as a Unix timestamp in seconds. Pass `0` to clear the due date: the to-do stays a to-do
and keeps appearing in `todos.list`, just without a `date_due` (stored as `date_due` equal to `date_created`). Omit
to leave the due date unchanged.

***

### date\_snoozed\_until?

```ts
date_snoozed_until?: number;
```

Defined in: [packages/web-api/src/types/request/todos.ts:76](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L76)

#### Description

Unix timestamp in seconds for when a snoozed to-do resurfaces. Required when `status` is `snoozed`. On
its own, without a `status`, it re-snoozes an already snoozed to-do to a new time. Ignored when `status` is
`pending` (which wakes the to-do) or `completed`.

***

### status?

```ts
status?: "pending" | "completed" | "snoozed";
```

Defined in: [packages/web-api/src/types/request/todos.ts:58](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L58)

#### Description

New status for the to-do. `snoozed` also requires `date_snoozed_until`. `pending` un-completes a
completed to-do and wakes a snoozed one. Omit to leave the status unchanged.

***

### title?

```ts
title?: string;
```

Defined in: [packages/web-api/src/types/request/todos.ts:64](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L64)

#### Description

New plain-text title, up to 500 characters. Only a manual to-do (`source_type` of `manual`) carries a
title of its own; a message- or file-sourced to-do takes its title from the source message or file, so passing
`title` for one returns `title_not_editable`. Omit to leave the title unchanged.

***

### todo\_id

```ts
todo_id: string;
```

Defined in: [packages/web-api/src/types/request/todos.ts:53](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/todos.ts#L53)

#### Description

The to-do to update, as returned in the `id` field of an `todos.list` entry.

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
