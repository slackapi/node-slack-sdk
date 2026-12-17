[@slack/web-api](../index.md) / SlackbotFeedbackListArguments

# Interface: SlackbotFeedbackListArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:6](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L6)

## Extends

- `TokenOverridable`

## Properties

### cursor?

```ts
cursor?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:17](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L17)

#### Description

Set `cursor` to `next_cursor` returned by the previous call to get the next page.

***

### limit?

```ts
limit?: number;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:15](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L15)

#### Description

Maximum number of feedback items to return. Must be between 1 and 200 both inclusive.

***

### since

```ts
since: number;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:11](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L11)

#### Description

Start of the window in unix seconds, included. Must be within the last 30 days on the first page.
Later pages with a `cursor` keep the same `since`.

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

### until

```ts
until: number;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:13](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L13)

#### Description

End of the window in unix seconds, included.
