[@slack/web-api](../index.md) / SlackListsItemsInfoArguments

# Interface: SlackListsItemsInfoArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:520](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L520)

## Extends

- `TokenOverridable`

## Properties

### id

```ts
id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:529](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L529)

#### Description

ID of item to delete.

***

### include\_is\_subscribed?

```ts
include_is_subscribed?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:534](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L534)

#### Description

Set to true to include is_subscribed data for the returned List row.

***

### list\_id

```ts
list_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:524](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L524)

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
