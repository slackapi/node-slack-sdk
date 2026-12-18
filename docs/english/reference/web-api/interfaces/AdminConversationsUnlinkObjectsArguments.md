[@slack/web-api](../index.md) / AdminConversationsUnlinkObjectsArguments

# Interface: AdminConversationsUnlinkObjectsArguments

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:300](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L300)

## Extends

- `TokenOverridable`

## Properties

### channel

```ts
channel: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:302](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L302)

#### Description

Channel ID for Slack channel that will be unlinked from the Salesforce record.

***

### new\_name

```ts
new_name: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:304](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L304)

#### Description

Channel name you would like to give to the channel that is being unlinked from the Salesforce record.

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
