[@slack/web-api](../index.md) / SlackbotSkillSetsItemsRemoveArguments

# Interface: SlackbotSkillSetsItemsRemoveArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:52](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L52)

## Extends

- `TokenOverridable`

## Properties

### skill\_ids

```ts
skill_ids: string[];
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:59](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L59)

#### Description

One to 20 skill IDs. Each distinct ID is processed once. Successful items are not rolled back if
other items fail.

***

### skill\_set\_id

```ts
skill_set_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:54](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L54)

#### Description

Skill set to remove the skills from.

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
