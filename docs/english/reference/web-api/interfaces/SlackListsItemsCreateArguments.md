[@slack/web-api](../index.md) / SlackListsItemsCreateArguments

# Interface: SlackListsItemsCreateArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:471](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L471)

## Extends

- `TokenOverridable`

## Properties

### duplicated\_item\_id?

```ts
duplicated_item_id?: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:480](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L480)

#### Description

ID of the record to make a copy of.

***

### initial\_fields?

```ts
initial_fields?: SlackListsItemField[];
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:490](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L490)

#### Description

Initial item data.

***

### list\_id

```ts
list_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:475](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L475)

#### Description

Encoded ID of the List.

***

### parent\_item\_id?

```ts
parent_item_id?: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:485](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L485)

#### Description

ID of the parent record for this subtask.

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
