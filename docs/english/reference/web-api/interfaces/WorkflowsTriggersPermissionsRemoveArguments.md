[@slack/web-api](../index.md) / WorkflowsTriggersPermissionsRemoveArguments

# Interface: WorkflowsTriggersPermissionsRemoveArguments

Defined in: [packages/web-api/src/types/request/workflows.ts:77](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/workflows.ts#L77)

## Extends

- `TokenOverridable`
- `WorkflowsTriggersPermissionsNamedEntities`

## Properties

### channel\_ids?

```ts
channel_ids?: string[];
```

Defined in: [packages/web-api/src/types/request/workflows.ts:55](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/workflows.ts#L55)

#### Description

List of encoded channel IDs

#### Inherited from

`WorkflowsTriggersPermissionsNamedEntities.channel_ids`

***

### org\_ids?

```ts
org_ids?: string[];
```

Defined in: [packages/web-api/src/types/request/workflows.ts:59](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/workflows.ts#L59)

#### Description

List of encoded organization IDs

#### Inherited from

`WorkflowsTriggersPermissionsNamedEntities.org_ids`

***

### team\_ids?

```ts
team_ids?: string[];
```

Defined in: [packages/web-api/src/types/request/workflows.ts:57](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/workflows.ts#L57)

#### Description

List of encoded workspace IDs

#### Inherited from

`WorkflowsTriggersPermissionsNamedEntities.team_ids`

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

### trigger\_id

```ts
trigger_id: string;
```

Defined in: [packages/web-api/src/types/request/workflows.ts:81](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/workflows.ts#L81)

#### Description

Encoded ID of the trigger

***

### user\_ids?

```ts
user_ids?: string[];
```

Defined in: [packages/web-api/src/types/request/workflows.ts:53](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/workflows.ts#L53)

#### Description

List of encoded user IDs

#### Inherited from

`WorkflowsTriggersPermissionsNamedEntities.user_ids`
