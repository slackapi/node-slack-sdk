[@slack/web-api](../index.md) / FilesCommentsDeleteArguments

# Interface: FilesCommentsDeleteArguments

Defined in: [packages/web-api/src/types/request/files.ts:239](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L239)

## Extends

- `FileArgument`
- `TokenOverridable`

## Properties

### file

```ts
file: string;
```

Defined in: [packages/web-api/src/types/request/files.ts:14](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L14)

#### Description

Encoded file ID.

#### Inherited from

`FileArgument.file`

***

### id

```ts
id: string;
```

Defined in: [packages/web-api/src/types/request/files.ts:241](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L241)

#### Description

The ID of the comment to delete.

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
