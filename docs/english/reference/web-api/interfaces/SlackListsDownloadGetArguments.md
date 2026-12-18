[@slack/web-api](../index.md) / SlackListsDownloadGetArguments

# Interface: SlackListsDownloadGetArguments

Defined in: [packages/web-api/src/types/request/slackLists.ts:404](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L404)

## Extends

- `TokenOverridable`

## Properties

### format?

```ts
format?: "csv" | "json";
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:419](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L419)

#### Description

Format the export was started with. Must match the `format` passed to `slackLists.download.start`.
Defaults to `csv`.

***

### include\_archived?

```ts
include_archived?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:425](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L425)

#### Description

Must match the `include_archived` passed to `slackLists.download.start`. The returned `download_url`
carries this through so the served export includes archived items when they were requested.

***

### include\_attachments?

```ts
include_attachments?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:432](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L432)

#### Description

Must match the `include_attachments` passed to `slackLists.download.start`. The returned
`download_url` carries this through so the served export matches what was generated. Only applies when `format`
is `json`.

***

### include\_threads?

```ts
include_threads?: boolean;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:438](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L438)

#### Description

Must match the `include_threads` passed to `slackLists.download.start`. The returned `download_url`
carries this through so the served export matches what was generated. Only applies when `format` is `json`.

***

### job\_id

```ts
job_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:413](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L413)

#### Description

The ID of the recently started job to export the List.

***

### list\_id

```ts
list_id: string;
```

Defined in: [packages/web-api/src/types/request/slackLists.ts:408](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackLists.ts#L408)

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
