[@slack/web-api](../index.md) / SlackbotSkillsUpdateArguments

# Interface: SlackbotSkillsUpdateArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:199](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L199)

## Extends

- `TokenOverridable`

## Properties

### category?

```ts
category?: 
  | ""
  | "communication"
  | "customer_support"
  | "data_and_analytics"
  | "engineering"
  | "other"
  | "product_management"
  | "productivity"
  | "professional_development"
  | "project_management"
  | "sales"
  | "system"
  | "team_management";
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:209](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L209)

#### Description

One of the skill categories. Send an empty string to clear.

***

### description?

```ts
description?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:207](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L207)

#### Description

When Slackbot should use the skill. Max 400 characters. Send an empty string to clear.

***

### display\_name?

```ts
display_name?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:203](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L203)

#### Description

Human-readable label. Max 255 characters.

***

### example\_prompt?

```ts
example_prompt?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:224](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L224)

#### Description

Max 200 characters. May contain `{skill}`. Send an empty string to clear.

***

### instructions?

```ts
instructions?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:205](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L205)

#### Description

Markdown that replaces the whole document.

***

### mcp\_servers?

```ts
mcp_servers?: object[];
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:226](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L226)

#### app\_id?

```ts
app_id?: string;
```

#### server\_id?

```ts
server_id?: string;
```

#### service\_type

```ts
service_type: string;
```

#### Description

Apps the skill needs. Replaces the whole list; send `[]` to clear.

***

### skill\_id

```ts
skill_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:201](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L201)

#### Description

Skill to change.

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
