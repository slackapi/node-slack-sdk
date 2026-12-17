[@slack/web-api](../index.md) / SlackbotSkillSetsUpdateArguments

# Interface: SlackbotSkillSetsUpdateArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:96](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L96)

## Extends

- `TokenOverridable`

## Properties

### description?

```ts
description?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:102](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L102)

#### Description

What the skill set is for. Max 2,000 characters. Send an empty string to clear.

***

### display\_name?

```ts
display_name?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:100](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L100)

#### Description

Human-readable label, 1 to 255 characters. Not unique.

***

### skill\_set\_id

```ts
skill_set_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:98](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L98)

#### Description

Skill set to change.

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
