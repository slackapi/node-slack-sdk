[@slack/types](../index.md) / EntityCommentsRequestedEvent

# Interface: EntityCommentsRequestedEvent

Defined in: [events/entity-comments-requested.ts:3](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L3)

## Properties

### cursor?

```ts
cursor?: string;
```

Defined in: [events/entity-comments-requested.ts:9](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L9)

***

### entity\_url

```ts
entity_url: string;
```

Defined in: [events/entity-comments-requested.ts:7](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L7)

***

### event\_ts

```ts
event_ts: string;
```

Defined in: [events/entity-comments-requested.ts:12](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L12)

***

### external\_ref

```ts
external_ref: object;
```

Defined in: [events/entity-comments-requested.ts:6](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L6)

#### id

```ts
id: string;
```

#### type?

```ts
type?: string;
```

***

### limit

```ts
limit: number;
```

Defined in: [events/entity-comments-requested.ts:10](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L10)

***

### link

```ts
link: object;
```

Defined in: [events/entity-comments-requested.ts:8](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L8)

#### domain

```ts
domain: string;
```

#### url

```ts
url: string;
```

***

### thread\_root\_id?

```ts
thread_root_id?: string;
```

Defined in: [events/entity-comments-requested.ts:11](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L11)

***

### trigger\_id

```ts
trigger_id: string;
```

Defined in: [events/entity-comments-requested.ts:13](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L13)

***

### type

```ts
type: "entity_comments_requested";
```

Defined in: [events/entity-comments-requested.ts:4](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L4)

***

### user

```ts
user: string;
```

Defined in: [events/entity-comments-requested.ts:5](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/events/entity-comments-requested.ts#L5)
