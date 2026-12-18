[@slack/web-api](../index.md) / ConversationsRequestSharedInviteApproveArguments

# Interface: ConversationsRequestSharedInviteApproveArguments

Defined in: [packages/web-api/src/types/request/conversations.ts:196](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L196)

## Extends

- `InviteID`
- `Partial`\<`ChannelID`\>
- `TokenOverridable`

## Properties

### channel\_id?

```ts
channel_id?: string;
```

Defined in: [packages/web-api/src/types/request/common.ts:85](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/common.ts#L85)

#### Description

Encoded channel ID.

#### Inherited from

[`AdminConversationsArchiveArguments`](AdminConversationsArchiveArguments.md).[`channel_id`](AdminConversationsArchiveArguments.md#channel_id)

***

### invite\_id

```ts
invite_id: string;
```

Defined in: [packages/web-api/src/types/request/conversations.ts:28](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L28)

#### Description

ID of the invite.

#### Inherited from

`InviteID.invite_id`

***

### is\_external\_limited?

```ts
is_external_limited?: boolean;
```

Defined in: [packages/web-api/src/types/request/conversations.ts:204](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L204)

#### Description

Optional boolean on whether the invited team will have post-only permissions in the channel.
Will override the value on the requested invite.

***

### message?

```ts
message?: object;
```

Defined in: [packages/web-api/src/types/request/conversations.ts:212](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/conversations.ts#L212)

#### is\_override

```ts
is_override: boolean;
```

##### Description

When `true`, will override the user specified message. Otherwise, `text` will be appended to the
user specified message on the invite request.

#### text

```ts
text: string;
```

##### Description

Text to include along with the email invite.

#### Description

Object describing the text to send along with the invite. If this object is specified, both `text`
and `is_override` are required properties. If `is_override` is set to `true`, `text` will override the original
invitation message. Otherwise, `text` will be appended to the original invitation message. The total length of the
message cannot exceed 560 characters. If `is_override` is set to `false`, the length of `text` and the user
specified message on the invite request in total must be less than 560 characters.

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
