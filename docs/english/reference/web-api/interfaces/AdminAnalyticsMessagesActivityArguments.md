[@slack/web-api](../index.md) / AdminAnalyticsMessagesActivityArguments

# Interface: AdminAnalyticsMessagesActivityArguments

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:208](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L208)

## Extends

- `TokenOverridable`

## Properties

### channel

```ts
channel: string;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:210](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L210)

#### Description

Channel ID for channel of the message activity to query.

***

### cursor?

```ts
cursor?: string;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:225](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L225)

#### Description

Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute
returned by a previous request's `response_metadata`. Default value fetches the first "page" of the collection.

***

### latest\_ts?

```ts
latest_ts?: string;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:220](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L220)

#### Description

Most recent timestamp to include in results. Defaults to current time. If not passed while still
passing the `oldest_ts` parameter, defaults to 7 days after `oldest_ts`.

***

### limit?

```ts
limit?: number;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:227](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L227)

#### Description

Maximum number of entries to return. Defaults to 50 if not passed. Max allowed is 100.

***

### oldest\_ts?

```ts
oldest_ts?: string;
```

Defined in: [packages/web-api/src/types/request/admin/analytics.ts:215](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/analytics.ts#L215)

#### Description

Oldest timestamp to include in the results. Defaults to 7 days before current time. If not passed
while still passing the `latest_ts` parameter, defaults to 7 days before `latest_ts`.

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
