[@slack/web-api](../index.md) / SlackbotSkillSetsLibraryAddArguments

# Interface: SlackbotSkillSetsLibraryAddArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:63](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L63)

## Extends

- `TokenOverridable`

## Properties

### skill\_set\_id

```ts
skill_set_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:65](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L65)

#### Description

Skill set to add to the caller's library.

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
