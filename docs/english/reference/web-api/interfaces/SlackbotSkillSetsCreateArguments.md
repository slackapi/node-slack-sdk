[@slack/web-api](../index.md) / SlackbotSkillSetsCreateArguments

# Interface: SlackbotSkillSetsCreateArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:6](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L6)

## Extends

- `TokenOverridable`

## Properties

### description?

```ts
description?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:10](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L10)

#### Description

What the skill set is for. Max 2,000 characters.

***

### display\_name

```ts
display_name: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:8](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L8)

#### Description

Human-readable label, 1 to 255 characters. Not unique.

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
