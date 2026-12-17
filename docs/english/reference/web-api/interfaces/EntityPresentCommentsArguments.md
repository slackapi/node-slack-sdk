[@slack/web-api](../index.md) / EntityPresentCommentsArguments

# Interface: EntityPresentCommentsArguments

Defined in: [packages/web-api/src/types/request/entity.ts:82](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L82)

## Extends

- `TokenOverridable`

## Properties

### can\_post\_comment?

```ts
can_post_comment?: boolean;
```

Defined in: [packages/web-api/src/types/request/entity.ts:94](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L94)

#### Description

Indicates whether the user has permissions to post comments.

***

### comments

```ts
comments: EntityComment[];
```

Defined in: [packages/web-api/src/types/request/entity.ts:88](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L88)

#### Description

Array of comments to present to the user. See the
[comment schema](https://docs.slack.dev/messaging/work-objects-comments#entity-present-comments-method)
for the full list of properties.

***

### cursor?

```ts
cursor?: string;
```

Defined in: [packages/web-api/src/types/request/entity.ts:92](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L92)

#### Description

App supplied cursor used for pagination, will be sent in the next request for comments.

***

### delete\_action\_id?

```ts
delete_action_id?: string;
```

Defined in: [packages/web-api/src/types/request/entity.ts:96](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L96)

#### Description

The block action id that will be sent when a delete request is initiated for a comment.

***

### error?

```ts
error?: object;
```

Defined in: [packages/web-api/src/types/request/entity.ts:102](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L102)

#### actions?

```ts
actions?: EntityActionButton[];
```

##### Description

Set of action buttons to be shown in case of a specific error.

#### custom\_message?

```ts
custom_message?: string;
```

##### Description

If status is 'custom', you can use this field to provide a message to the client.

#### custom\_title?

```ts
custom_title?: string;
```

##### Description

If status is 'custom', you can use this field to provide a title to the client.

#### message\_format?

```ts
message_format?: string;
```

##### Description

String format, eg. 'markdown'.

#### status

```ts
status: string;
```

##### Description

Error status indicating why the entity could not be presented.

#### Description

Error response preventing comments data from being returned.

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

***

### trigger\_id

```ts
trigger_id: string;
```

Defined in: [packages/web-api/src/types/request/entity.ts:90](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L90)

#### Description

A reference to the original user action that initiated the request.

***

### user\_auth\_required?

```ts
user_auth_required?: boolean;
```

Defined in: [packages/web-api/src/types/request/entity.ts:98](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L98)

#### Description

Set to true (or 1) to indicate that the user must authenticate to see the comments data.

***

### user\_auth\_url?

```ts
user_auth_url?: string;
```

Defined in: [packages/web-api/src/types/request/entity.ts:100](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/entity.ts#L100)

#### Description

A custom URL to which users are directed for authentication if required.
