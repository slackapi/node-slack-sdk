[@slack/web-api](../index.md) / SlackListsItemsDeleteMultipleArguments

# Interface: SlackListsItemsDeleteMultipleArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:507](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L507)

## Extends

- `TokenOverridable`

## Properties

### ids

```ts
ids: string[];
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:516](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L516)

#### Description

IDs of the items to delete.

***

### list\_id

```ts
list_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:511](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L511)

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
