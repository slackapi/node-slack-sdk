[@slack/web-api](../index.md) / SlackbotSkillSetsLibraryRemoveArguments

# Interface: SlackbotSkillSetsLibraryRemoveArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:69](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L69)

## Extends

- `TokenOverridable`

## Properties

### skill\_set\_id

```ts
skill_set_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:71](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L71)

#### Description

Skill set to remove from the caller's library.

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
