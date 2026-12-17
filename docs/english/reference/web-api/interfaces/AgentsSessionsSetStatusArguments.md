[@slack/web-api](../index.md) / AgentsSessionsSetStatusArguments

# Interface: AgentsSessionsSetStatusArguments

Defined in: [packages/web-api/src/types/request/agents.ts:248](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L248)

## Extends

- `TokenOverridable`

## Properties

### channel\_id

```ts
channel_id: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:250](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L250)

#### Description

ID of the channel containing the agent session.

***

### icon\_emoji?

```ts
icon_emoji?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:273](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L273)

#### Description

Emoji to use as the agent's icon. Takes priority over `icon_url`. Remains in effect until you clear it
(pass `null`) or set a new value. Requires the `chat:write.customize` scope.

#### Example

```ts
:chart_with_upwards_trend:
```

***

### icon\_url?

```ts
icon_url?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:279](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L279)

#### Description

URL to an image to use as the agent's icon. Remains in effect until you clear it (pass `null`) or set
a new value. Requires the `chat:write.customize` scope.

#### Example

```ts
http://lorempixel.com/48/48
```

***

### initiator\_user\_id?

```ts
initiator_user_id?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:267](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L267)

#### Description

The user who initiated the session. Only used when creating a new session; ignored if the session
already exists. Must be a member of the channel.

***

### status

```ts
status: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:252](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L252)

#### Description

The lifecycle status to set. Acceptable values: `active`, `processing`, `suspended`, `closed`.

***

### thread\_ts?

```ts
thread_ts?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:257](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L257)

#### Description

Timestamp of the thread root message the session is scoped to. Required for thread-based sessions in
regular channels and DMs. Must be omitted for session channels.

***

### title?

```ts
title?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:262](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L262)

#### Description

Title for the agent session (max 200 characters). Only used when creating a new session; ignored if
the session already exists. To rename an existing session, use `agents.sessions.rename`.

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

Defined in: [packages/web-api/src/types/request/agents.ts:285](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L285)

#### Description

Display name override for the agent (max 200 characters). Remains in effect until you clear it (pass
`null`) or set a new value. Requires the `chat:write.customize` scope.

#### Example

```ts
My Bot
```
