[@slack/web-api](../index.md) / AdminConversationsCreateForObjectsArguments

# Interface: AdminConversationsCreateForObjectsArguments

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:121](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L121)

## Extends

- `TokenOverridable`

## Properties

### invite\_object\_team?

```ts
invite_object_team?: boolean;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:139](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L139)

#### Description

Optional flag to add all team members related to the object to the newly created Salesforce channel.
When true, adds a maximum of 100 team members to the channel.

#### Example

```ts
true
```

***

### object\_id

```ts
object_id: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:127](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L127)

#### Description

Object / Record ID (15 or 18 digit accepted). See
[here](https://help.salesforce.com/s/articleView?id=000385008&type=1) for how to look up an ID.

#### Example

```ts
0019000000DmehKAAR
```

***

### salesforce\_org\_id

```ts
salesforce_org_id: string;
```

Defined in: [packages/web-api/src/types/request/admin/conversations.ts:133](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/conversations.ts#L133)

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
