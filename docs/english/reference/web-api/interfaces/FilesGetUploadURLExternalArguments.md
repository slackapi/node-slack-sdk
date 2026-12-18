[@slack/web-api](../index.md) / FilesGetUploadURLExternalArguments

# Interface: FilesGetUploadURLExternalArguments

Defined in: [packages/web-api/src/types/request/files.ts:109](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L109)

## Extends

- `TokenOverridable`

## Properties

### ~~alt\_text?~~

```ts
alt_text?: string;
```

Defined in: [packages/web-api/src/types/request/files.ts:117](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L117)

#### Deprecated

Slack does not use this. Use `alt_txt`.

***

### alt\_txt?

```ts
alt_txt?: string;
```

Defined in: [packages/web-api/src/types/request/files.ts:115](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L115)

#### Description

Description of image for screen-reader.

***

### filename

```ts
filename: string;
```

Defined in: [packages/web-api/src/types/request/files.ts:111](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L111)

#### Description

Name of the file being uploaded.

***

### length

```ts
length: number;
```

Defined in: [packages/web-api/src/types/request/files.ts:113](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L113)

#### Description

Size in bytes of the file being uploaded.

***

### snippet\_type?

```ts
snippet_type?: string;
```

Defined in: [packages/web-api/src/types/request/files.ts:119](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L119)

#### Description

Syntax type of the snippet being uploaded. E.g. `python`.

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
