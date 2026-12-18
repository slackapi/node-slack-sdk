[@slack/web-api](../index.md) / SlackListsUpdateArguments

# Interface: SlackListsUpdateArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:589](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L589)

## Extends

- `TokenOverridable`

## Properties

### description\_blocks?

```ts
description_blocks?: RichTextBlock[];
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:603](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L603)

#### Description

A rich text description of the List.

***

### id

```ts
id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:593](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L593)

#### Description

Encoded ID of the List.

***

### name?

```ts
name?: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:598](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L598)

#### Description

Name of the List.

***

### todo\_mode?

```ts
todo_mode?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:608](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L608)

#### Description

Boolean indicating whether the List should be used to track todo tasks.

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
