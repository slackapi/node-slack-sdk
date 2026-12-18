[@slack/web-api](../index.md) / AdminConversationsBulkSetPropertiesArguments

# Interface: AdminConversationsBulkSetPropertiesArguments

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:71](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L71)

## Extends

- `TokenOverridable`

## Properties

### channel\_ids

```ts
channel_ids: [string, ...string[]];
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:73](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L73)

#### Description

An array of channel IDs on which to set the property.

***

### property

```ts
property: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:78](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L78)

#### Description

The property for this channel in a key value format. Only one property can be updated at a time

#### Example

```ts
{"exclude_from_slack_ai": true }
```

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
