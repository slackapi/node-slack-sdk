[@slack/web-api](../index.md) / AdminAnalyticsMessagesMetadataArguments

# Interface: AdminAnalyticsMessagesMetadataArguments

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:231](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L231)

## Extends

- `TokenOverridable`

## Properties

### channel

```ts
channel: string;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:233](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L233)

#### Description

Channel ID for channel containing the messages to query.

***

### cursor?

```ts
cursor?: string;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:243](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L243)

#### Description

Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.
See [pagination](https://docs.slack.dev/apis/web-api/pagination) for more detail.

***

### latest\_ts?

```ts
latest_ts?: string;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:237](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L237)

#### Description

Most recent timestamp to include in the results. If not passed, defaults to current time.

***

### oldest\_ts?

```ts
oldest_ts?: string;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:235](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L235)

#### Description

Oldest timestamp to include in the results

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
