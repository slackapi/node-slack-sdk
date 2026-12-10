[@slack/web-api](../index.md) / AgentsSessionsRenameArguments

# Interface: AgentsSessionsRenameArguments

Defined in: [packages/web-api/src/types/request/agents.ts:235](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L235)

## Extends

- `TokenOverridable`

## Properties

### channel\_id

```ts
channel_id: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:237](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L237)

#### Description

ID of the channel containing the agent session.

***

### thread\_ts?

```ts
thread_ts?: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:244](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L244)

#### Description

Timestamp of the thread root message the session is scoped to. Required for thread-based sessions in
regular channels and DMs. Must be omitted for session channels.

***

### title

```ts
title: string;
```

Defined in: [packages/web-api/src/types/request/agents.ts:239](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/agents.ts#L239)

#### Description

New title for the agent session (1-200 characters). For a session channel, this also renames the channel.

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
