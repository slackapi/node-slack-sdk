[@slack/web-api](../index.md) / SlackListsDownloadStartArguments

# Interface: SlackListsDownloadStartArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:442](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L442)

## Extends

- `TokenOverridable`

## Properties

### format?

```ts
format?: "csv" | "json";
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:457](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L457)

#### Description

Format of the export. Defaults to `csv` for backward compatibility. Use `json` for a complete,
hierarchical export.

***

### include\_archived?

```ts
include_archived?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:451](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L451)

#### Description

Boolean indicating whether to include archived items.

***

### include\_attachments?

```ts
include_attachments?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:462](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L462)

#### Description

Include file attachment metadata and access paths in the export. Only applies when `format` is `json`.

***

### include\_threads?

```ts
include_threads?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:467](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L467)

#### Description

Include each item's conversation thread in the export. Only applies when `format` is `json`.

***

### list\_id

```ts
list_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:446](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L446)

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
