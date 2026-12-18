[@slack/web-api](../index.md) / ChatStartStreamArguments

# Interface: ChatStartStreamArguments

Defined in: [packages/web-api/src/types/request/chat.ts:262](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L262)

## Extends

- `TokenOverridable`
- `Channel`
- `Partial`\<`MarkdownText`\>
- `ThreadTS`

## Properties

### channel

```ts
channel: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:22](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L22)

#### Description

Channel ID for the message.

#### Inherited from

`Channel.channel`

***

### chunks?

```ts
chunks?: AnyChunk[];
```

Defined in: [packages/web-api/src/types/request/chat.ts:270](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L270)

#### Description

Array of streaming chunks. Can include
[markdown text chunk](https://docs.slack.dev/reference/methods/chat.startStream#markdown_text-chunks) objects,
[task update chunk](https://docs.slack.dev/reference/methods/chat.startStream#task_update-chunks) objects,
[plan update chunks](https://docs.slack.dev/reference/methods/chat.startStream#plan_update-chunks), or
[blocks chunks](https://docs.slack.dev/reference/methods/chat.startStream#blocks-chunks).

***

### icon\_emoji?

```ts
icon_emoji?: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:289](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L289)

#### Description

Emoji to use as the icon for this message. Overrides `icon_url`.

#### Example

```ts
:chart_with_upwards_trend:
```

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:294](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L294)

#### Description

Image URL to use as the icon for this message.

#### Example

```ts
http://lorempixel.com/48/48
```

***

### markdown\_text?

```ts
markdown_text?: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:63](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L63)

#### Description

Accepts message text formatted in markdown. This argument should not be used in conjunction with `blocks` or `text`. Limit this field to 12,000 characters.

#### Example

```ts
**This is bold text**
```

#### Inherited from

`Partial.markdown_text`

***

### recipient\_team\_id?

```ts
recipient_team_id?: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:275](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L275)

#### Description

The encoded ID of the team the user receiving the streaming text belongs to. Required when streaming
to channels.

***

### recipient\_user\_id?

```ts
recipient_user_id?: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:279](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L279)

#### Description

The encoded ID of the user to receive the streaming text. Required when streaming to channels.

***

### task\_display\_mode?

```ts
task_display_mode?: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:284](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L284)

#### Description

Specifies how tasks are displayed in the message. `timeline` task updates render as individual task
cards interleaved with streamed text. `plan` task updates render together in a plan block.

***

### thread\_ts

```ts
thread_ts: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:92](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L92)

#### Description

Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts`
value; use its parent's value instead.

#### Inherited from

`ThreadTS.thread_ts`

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

### username?

```ts
username?: string;
```

Defined in: [packages/web-api/src/types/request/chat.ts:299](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L299)

#### Description

The bot's username to display.

#### Example

```ts
My Bot
```
