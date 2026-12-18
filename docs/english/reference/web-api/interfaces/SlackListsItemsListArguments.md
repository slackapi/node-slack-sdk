[@slack/web-api](../index.md) / SlackListsItemsListArguments

# Interface: SlackListsItemsListArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:538](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L538)

## Extends

- `TokenOverridable`

## Properties

### archived?

```ts
archived?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:557](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L557)

#### Description

Boolean indicating whether archived items or normal items should be returned.

***

### cursor?

```ts
cursor?: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:552](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L552)

#### Description

Next cursor for pagination.

***

### include\_list?

```ts
include_list?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:563](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L563)

#### Description

Set to `true` to also return the parent `list` object, including its title, column schema, and total
row count. Defaults to `false` to keep the response small.

***

### limit?

```ts
limit?: number;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:547](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L547)

#### Description

The maximum number of records to return.

***

### list\_id

```ts
list_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:542](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L542)

#### Description

Encoded ID of the List.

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

### view\_id?

```ts
view_id?: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:572](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L572)

#### Description

ID of a view on the list, from `list_metadata.views`. Returns only the items that view shows, in its
order: its filters, sorts and completed-items setting apply, and subtasks are left out, as they are from a view's
count. Page with `cursor` as usual; a cursor from one view does not work for another or without `view_id`. Can't
be combined with `archived`. Pages are positions in the view when each is read, so items that change between pages
can be skipped or repeated.
