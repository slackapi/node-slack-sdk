[@slack/web-api](../index.md) / SlackbotSkillsUpdateArguments

# Interface: SlackbotSkillsUpdateArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:225](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L225)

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

Defined in: [packages/web-api/src/types/request/slackbot.ts:235](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L235)

#### Description

One of the skill categories. Send an empty string to clear.

***

### custom\_category\_id?

```ts
custom_category_id?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:254](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L254)

#### Description

An existing custom category ID from the caller's organization. Replaces the current category.
Requires custom categories to be enabled for the caller. Cannot be combined with `category`; omit both fields to
leave the category unchanged.

***

### description?

```ts
description?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:233](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L233)

#### Description

When Slackbot should use the skill. Max 400 characters. Send an empty string to clear.

***

### display\_name?

```ts
display_name?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:229](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L229)

#### Description

Human-readable label. Max 255 characters.

***

### example\_prompt?

```ts
example_prompt?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:256](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L256)

#### Description

Max 200 characters. May contain `{skill}`. Send an empty string to clear.

***

### instructions?

```ts
instructions?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:231](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L231)

#### Description

Markdown that replaces the whole document.

***

### mcp\_servers?

```ts
mcp_servers?: object[];
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:258](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L258)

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

Defined in: [packages/web-api/src/types/request/slackbot.ts:227](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L227)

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
