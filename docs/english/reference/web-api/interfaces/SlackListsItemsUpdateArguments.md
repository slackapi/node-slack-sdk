[@slack/web-api](../index.md) / SlackListsItemsUpdateArguments

# Interface: SlackListsItemsUpdateArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:576](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L576)

## Extends

- `TokenOverridable`

## Properties

### cells

```ts
cells: SlackListsItemCellUpdate[];
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:585](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L585)

#### Description

Cells to update. Each cell includes the row_id, column_id, and field value.

***

### list\_id

```ts
list_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:580](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L580)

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
