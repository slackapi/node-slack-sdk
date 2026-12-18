[@slack/web-api](../index.md) / SlackbotSkillsLibraryAddArguments

# Interface: SlackbotSkillsLibraryAddArguments

Defined in: [packages/web-api/src/types/request/slackbot.ts:159](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L159)

## Extends

- `TokenOverridable`

## Properties

### app\_id?

```ts
app_id?: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:166](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L166)

#### Description

Encoded ID of an agent app. Turns the skill on for that agent only, leaving the caller's own library
unchanged. A token issued to an app can only pass that app's own ID. Seamless user tokens can't pass `app_id`.

***

### skill\_id

```ts
skill_id: string;
```

Defined in: [packages/web-api/src/types/request/slackbot.ts:161](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/slackbot.ts#L161)

#### Description

Skill to turn on for the caller.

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
