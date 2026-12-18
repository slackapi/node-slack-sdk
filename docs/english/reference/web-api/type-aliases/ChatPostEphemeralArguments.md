[@slack/web-api](../index.md) / ChatPostEphemeralArguments

# Type Alias: ChatPostEphemeralArguments

```ts
type ChatPostEphemeralArguments = TokenOverridable & MessageContents & object & Authorship & Parse & LinkNames & Partial<ThreadTS>;
```

Defined in: [packages/web-api/src/types/request/chat.ts:195](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/chat.ts#L195)

## Type Declaration

### metadata?

```ts
metadata?: Partial<MessageMetadata> & object;
```

#### Type Declaration

##### entities?

```ts
entities?: EntityMetadata[];
```

###### Description

An array of work object entities.

#### Description

JSON object with an `entities` array of work object entity metadata. Only entity metadata is
supported: ephemeral messages are not persisted and never dispatch `message_metadata_*` events, so
`event_type`/`event_payload` message metadata is ignored here. Each entity requires `entity_type`,
`entity_payload`, `external_ref`, and `url`.

### user

```ts
user: string;
```

#### Description

`id` of the user who will receive the ephemeral message.
The user should be in the channel specified by the `channel` argument.
