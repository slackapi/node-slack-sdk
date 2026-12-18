[@slack/web-api](../index.md) / FilesCompleteUploadExternalArguments

# Type Alias: FilesCompleteUploadExternalArguments

```ts
type FilesCompleteUploadExternalArguments = FileDestinationArgument & TokenOverridable & object;
```

Defined in: [packages/web-api/src/types/request/files.ts:71](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/files.ts#L71)

## Type Declaration

### blocks?

```ts
blocks?: (KnownBlock | Block)[];
```

#### Description

An array of structured rich text blocks. If the `initial_comment` field is provided, the `blocks` field is ignored.

#### Example

```ts
[{"type": "section", "text": {"type": "plain_text", "text": "Hello world"}}]
```

#### See

[https://docs.slack.dev/reference/block-kit/blocks](https://docs.slack.dev/reference/block-kit/blocks)

### channels?

```ts
channels?: string;
```

#### Description

Comma-separated string of channel IDs or user IDs where the file will be shared.

### files

```ts
files: [FileUploadComplete, ...FileUploadComplete[]];
```

#### Description

Array of file IDs and their corresponding (optional) titles.

#### Example

```ts
[{"id":"F044GKUHN9Z", "title":"slack-test"}]
```

### icon\_emoji?

```ts
icon_emoji?: string;
```

#### Description

Emoji to use as the icon for the file share message. Overrides `icon_url`. Requires the
[\`chat:write.customize\`](https://docs.slack.dev/reference/scopes/chat.write.customize) scope.

### icon\_url?

```ts
icon_url?: string;
```

#### Description

URL to an image to use as the icon for the file share message. Requires the
[\`chat:write.customize\`](https://docs.slack.dev/reference/scopes/chat.write.customize) scope.

### initial\_comment?

```ts
initial_comment?: string;
```

#### Description

The message text introducing the file in the specified channel.

### username?

```ts
username?: string;
```

#### Description

Set your bot's user name for the file share message. Requires the
[\`chat:write.customize\`](https://docs.slack.dev/reference/scopes/chat.write.customize) scope.
