[@slack/web-api](../index.md) / WorkflowsTriggersPermissionsSetArguments

# Type Alias: WorkflowsTriggersPermissionsSetArguments

```ts
type WorkflowsTriggersPermissionsSetArguments = TokenOverridable & object & (
  | {
  channel_ids?: never;
  org_ids?: never;
  permission_type: "everyone" | "app_collaborators";
  team_ids?: never;
  user_ids?: never;
}
  | object & WorkflowsTriggersPermissionsSetNamedEntities);
```

Defined in: [packages/web-api/src/types/request/workflows.ts:91](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/workflows.ts#L91)

## Type Declaration

### trigger\_id

```ts
trigger_id: string;
```

#### Description

Encoded ID of the trigger
