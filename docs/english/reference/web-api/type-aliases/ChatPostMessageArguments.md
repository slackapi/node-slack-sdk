[@slack/web-api](../index.md) / ChatPostMessageArguments

# Type Alias: ChatPostMessageArguments

```ts
type ChatPostMessageArguments = TokenOverridable & MessageContents & ReplyInThread & Authorship & Parse & LinkNames & ChatPostMessageMetadata & Unfurls & object;
```

Defined in: [packages/web-api/src/types/request/chat.ts:218](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L218)

## Type Declaration

### current\_draft\_last\_updated\_ts?

```ts
current_draft_last_updated_ts?: string;
```

#### Description

This field represents the timestamp of the draft's last update at the time this API is called. If
the current message is a draft, this field can be provided to ensure synchronization with the server.

#### Example

```ts
1524523204.000192
```

### mrkdwn?

```ts
mrkdwn?: boolean;
```

#### Description

Disable Slack markup parsing by setting to `false`. Enabled by default.

### unfurl\_app\_links?

```ts
unfurl_app_links?: boolean;
```

#### Description

Pass `true` to unfurl links from installed apps, or `false` to prevent app links from unfurling. When
omitted, app links follow the `unfurl_links` setting.
