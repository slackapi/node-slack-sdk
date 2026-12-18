[@slack/web-api](../index.md) / ChatStopStreamArguments

# Type Alias: ChatStopStreamArguments

```ts
type ChatStopStreamArguments = TokenOverridable & ChannelAndTS & Partial<MarkdownText> & Partial<Metadata> & object;
```

Defined in: [packages/web-api/src/types/request/chat.ts:302](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L302)

## Type Declaration

### blocks?

```ts
blocks?: (KnownBlock | Block)[];
```

#### Description

A list of blocks that will be rendered at the bottom of the finalized message.

### chunks?

```ts
chunks?: AnyChunk[];
```

#### Description

Array of streaming chunks. Can include
[markdown text chunk](https://docs.slack.dev/reference/methods/chat.stopStream#markdown_text-chunks)
objects, [task update chunk](https://docs.slack.dev/reference/methods/chat.stopStream#task_update-chunks)
objects, [plan update chunks](https://docs.slack.dev/reference/methods/chat.stopStream#plan_update-chunks),
or [blocks chunks](https://docs.slack.dev/reference/methods/chat.stopStream#blocks-chunks).

### session\_status?

```ts
session_status?: string;
```

#### Description

The session status to set after stopping the stream.
