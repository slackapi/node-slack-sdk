[@slack/web-api](../index.md) / SlackListsItemsDeleteArguments

# Interface: SlackListsItemsDeleteArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:494](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L494)

## Extends

- `TokenOverridable`

## Properties

### id

```ts
id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:503](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L503)

#### Description

ID of item to delete.

***

### list\_id

```ts
list_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:498](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L498)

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
