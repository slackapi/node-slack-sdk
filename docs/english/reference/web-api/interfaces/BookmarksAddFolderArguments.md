[@slack/web-api](../index.md) / BookmarksAddFolderArguments

# Interface: BookmarksAddFolderArguments

Defined in: [packages/web-api/src/types/request/bookmarks.ts:25](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L25)

## Extends

- `ChannelID`
- `Omit`\<`BookmarkFields`, `"link"`\>
- `TokenOverridable`

## Properties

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

[`BookmarksAddArguments`](BookmarksAddArguments.md).[`emoji`](BookmarksAddArguments.md#emoji)

***

### title

```ts
title: string;
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:8](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L8)

#### Description

Title for the bookmark.

#### Inherited from

[`BookmarksAddArguments`](BookmarksAddArguments.md).[`title`](BookmarksAddArguments.md#title)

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
type: "local_folder";
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:27](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L27)

#### Description

Type of the bookmark. Use `BookmarksAddArguments` with `link` to add a link.
