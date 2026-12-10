[@slack/web-api](../index.md) / SlackbotSkillSetsUpdateArguments

# Interface: SlackbotSkillSetsUpdateArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:81](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L81)

## Extends

- `TokenOverridable`

## Properties

### description?

```ts
description?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:87](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L87)

#### Description

What the skill set is for. Max 2,000 characters. Send an empty string to clear.

***

### display\_name?

```ts
display_name?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:85](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L85)

#### Description

Human-readable label, 1 to 255 characters. Not unique.

***

### skill\_set\_id

```ts
skill_set_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:83](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L83)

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
