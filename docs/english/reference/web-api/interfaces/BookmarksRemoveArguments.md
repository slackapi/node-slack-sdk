[@slack/web-api](../index.md) / BookmarksRemoveArguments

# Interface: BookmarksRemoveArguments

Defined in: [packages/web-api/src/types/request/bookmarks.ts:41](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L41)

## Extends

- `ChannelID`
- `ID`
- `TokenOverridable`

## Properties

### bookmark\_id

```ts
bookmark_id: string;
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:4](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L4)

#### Inherited from

`ID.bookmark_id`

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

### quip\_section\_id?

```ts
quip_section_id?: string;
```

Defined in: [packages/web-api/src/types/request/bookmarks.ts:43](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/bookmarks.ts#L43)

#### Description

Quip section ID to unbookmark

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
