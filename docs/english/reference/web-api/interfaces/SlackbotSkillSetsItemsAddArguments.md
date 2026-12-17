[@slack/web-api](../index.md) / SlackbotSkillSetsItemsAddArguments

# Interface: SlackbotSkillSetsItemsAddArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:41](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L41)

## Extends

- `TokenOverridable`

## Properties

### skill\_ids

```ts
skill_ids: string[];
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:48](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L48)

#### Description

One to 20 canvas skill IDs. Each distinct ID is processed once, in the order it first appears.
Successful items are not rolled back if other items fail.

***

### skill\_set\_id

```ts
skill_set_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:43](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L43)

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
