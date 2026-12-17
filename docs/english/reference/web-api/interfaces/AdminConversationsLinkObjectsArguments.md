[@slack/web-api](../index.md) / AdminConversationsLinkObjectsArguments

# Interface: AdminConversationsLinkObjectsArguments

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:144](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L144)

## Extends

- `TokenOverridable`

## Properties

### channel

```ts
channel: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:146](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L146)

#### Description

Channel ID for Slack channel that will be linked to a Salesforce record.

***

### record\_id

```ts
record_id: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:152](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L152)

#### Description

Salesforce record ID (15 or 18 digit accepted). See
[here](https://help.salesforce.com/s/articleView?id=000385008&type=1) for how to look up record ID.

#### Example

```ts
0019000000DmehKAAR
```

***

### salesforce\_org\_id

```ts
salesforce_org_id: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:158](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L158)

#### Description

Salesforce org ID (15 or 18 digit accepted). See
[here](https://help.salesforce.com/s/articleView?id=000385215&type=1) for how to look up Salesforce org ID.

#### Example

```ts
00DGC00000024hsuWY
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
