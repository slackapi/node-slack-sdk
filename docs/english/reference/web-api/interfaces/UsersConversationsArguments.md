[@slack/web-api](../index.md) / UsersConversationsArguments

# Interface: UsersConversationsArguments

Defined in: [packages/web-api/src/types/request/users.ts:11](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L11)

## Extends

- `TokenOverridable`
- `CursorPaginationEnabled`
- `OptionalTeamAssignable`

## Properties

### cursor?

```ts
cursor?: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:16](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L16)

#### Description

Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
returned by a previous request's `response_metadata`.
Default value fetches the first "page" of the collection.

#### See

[pagination](https://docs.slack.dev/apis/web-api/pagination) for more detail.

#### Inherited from

`CursorPaginationEnabled.cursor`

***

### exclude\_archived?

```ts
exclude_archived?: boolean;
```

Defined in: [packages/web-api/src/types/request/users.ts:13](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L13)

#### Description

Set to `true` to exclude archived channels from the list. Default is `false`.

***

### exclude\_muted?

```ts
exclude_muted?: boolean;
```

Defined in: [packages/web-api/src/types/request/users.ts:15](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L15)

#### Description

Set to `true` to exclude muted channels from the list

***

### limit?

```ts
limit?: number;
```

Defined in: [packages/web-api/src/types/request/common.ts:9](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L9)

#### Description

The maximum number of items to return. Fewer than the requested number of items may be returned,
even if the end of the list hasn't been reached. Must be an integer with a max value of `999`. Default is `100`.

#### Inherited from

`CursorPaginationEnabled.limit`

***

### team\_id?

```ts
team_id?: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:70](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L70)

#### Description

If using an org token, `team_id` is required.

#### Inherited from

`OptionalTeamAssignable.team_id`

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

### types?

```ts
types?: string;
```

Defined in: [packages/web-api/src/types/request/users.ts:20](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L20)

#### Description

Mix and match channel types by providing a comma-separated list of any combination of
`public_channel`, `private_channel`, `mpim` and `im`. Defaults to `public_channel`.

***

### user?

```ts
user?: string;
```

Defined in: [packages/web-api/src/types/request/users.ts:25](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/users.ts#L25)

#### Description

Browse conversations by a specific user ID's membership.
Non-public channels are restricted to those where the calling user shares membership.
