[@slack/web-api](../index.md) / ChatScheduleMessageArguments

# Type Alias: ChatScheduleMessageArguments

```ts
type ChatScheduleMessageArguments = TokenOverridable & MessageContents & object & ReplyInThread & Parse & LinkNames & AsUser & Metadata & Unfurls;
```

Defined in: [packages/web-api/src/types/request/chat.ts:242](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L242)

## Type Declaration

### post\_at

```ts
post_at: string | number;
```

#### Description

Unix timestamp representing the future time the message should post to Slack.
