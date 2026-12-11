[@slack/web-api](../index.md) / AdminConversationsSetTeamsArguments

# Interface: AdminConversationsSetTeamsArguments

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:248](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L248)

## Extends

- `ChannelID`
- `TokenOverridable`

## Properties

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

### org\_channel?

```ts
org_channel?: boolean;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:250](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L250)

#### Description

Set to `true` if channel has to be converted to an org channel. Defaults to `false`.

***

### target\_team\_ids?

```ts
target_team_ids?: string[];
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:255](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L255)

#### Description

A list of workspaces to which the channel should be shared.
Not required if the channel is being shared org-wide.

***

### team\_id?

```ts
team_id?: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:260](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L260)

#### Description

The workspace to which the channel belongs.
Omit this argument if the channel is a cross-workspace shared channel.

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
