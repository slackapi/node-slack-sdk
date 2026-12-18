[@slack/web-api](../index.md) / BookmarksAddArguments

# Interface: BookmarksAddArguments

Defined in: [packages/web-api/src/types/request/bookmarks.ts:16](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L16)

## Extends

- `ChannelID`
- `BookmarkFields`
- `TokenOverridable`

## Properties

### access\_level?

```ts
access_level?: "read" | "write";
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:22](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L22)

#### Description

The level that we are setting the file's permission to (read or write)

***

### channel\_id

```ts
channel_id: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:85](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L85)

#### Description

Encoded channel ID.

#### Inherited from

`ChannelID.channel_id`

***

### emoji?

```ts
emoji?: string;
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:12](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L12)

#### Description

Emoji tag to apply to the bookmark.

#### Inherited from

`BookmarkFields.emoji`

***

### entity\_id?

```ts
entity_id?: string;
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:20](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L20)

#### Description

ID of the entity being bookmarked. Only applies to message and file types.

***

### link

```ts
link: string;
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:10](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L10)

#### Description

Link to bookmark.

#### Inherited from

`BookmarkFields.link`

***

### parent\_id?

```ts
parent_id?: string;
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:24](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L24)

#### Description

ID of the folder to add this link to. Must be a `local_folder` bookmark.

***

### title

```ts
title: string;
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:8](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L8)

#### Description

Title for the bookmark.

#### Inherited from

`BookmarkFields.title`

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

***

### type

```ts
type: "link";
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:18](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L18)

#### Description

Type of the bookmark. Use `BookmarksAddFolderArguments` with `local_folder` to create a folder.
