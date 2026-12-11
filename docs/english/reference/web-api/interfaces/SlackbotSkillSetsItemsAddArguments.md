[@slack/web-api](../index.md) / SlackbotSkillSetsItemsAddArguments

# Interface: SlackbotSkillSetsItemsAddArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:26](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L26)

## Extends

- `TokenOverridable`

## Properties

### skill\_ids

```ts
skill_ids: string[];
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:33](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L33)

#### Description

One to 20 canvas skill IDs. Each distinct ID is processed once, in the order it first appears.
Successful items are not rolled back if other items fail.

***

### skill\_set\_id

```ts
skill_set_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:28](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L28)

#### Description

Skill set to add the skills to.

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
