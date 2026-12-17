[@slack/web-api](../index.md) / SlackbotTracesListArguments

# Interface: SlackbotTracesListArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:234](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L234)

## Extends

- `TokenOverridable`

## Properties

### cursor?

```ts
cursor?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:248](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L248)

#### Description

Set `cursor` to `next_cursor` returned by the previous call to get the next page.

***

### limit?

```ts
limit?: number;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:246](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L246)

#### Description

Maximum number of spans to return. Must be between 1 and 1,000 both inclusive. A trace's spans can
be split across pages; OTel tools join them by `traceId`.

***

### since

```ts
since: number;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:239](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L239)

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

Defined in: [packages/web-api/src/types/request/slackbot.ts:241](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L241)

#### Description

End of the window in unix seconds, included.
