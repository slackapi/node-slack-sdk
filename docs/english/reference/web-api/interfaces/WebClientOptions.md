[@slack/web-api](../index.md) / WebClientOptions

# Interface: WebClientOptions

Defined in: [packages/web-api/src/WebClient.ts:49](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L49)

## Properties

### allowAbsoluteUrls?

```ts
allowAbsoluteUrls?: boolean;
```

Defined in: [packages/web-api/src/WebClient.ts:77](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L77)

Determines if a dynamic method name being an absolute URL overrides the configured slackApiUrl.
When set to false, the URL used in Slack API requests will always begin with the slackApiUrl.

See [https://docs.slack.dev/tools/node-slack-sdk/web-api/#call-a-method](https://docs.slack.dev/tools/node-slack-sdk/web-api/#call-a-method) for more details.

#### Default

```ts
true
```

***

### fetch?

```ts
fetch?: FetchFunction;
```

Defined in: [packages/web-api/src/WebClient.ts:65](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L65)

A custom `fetch` implementation conforming to the WHATWG Fetch standard.
Defaults to `globalThis.fetch`. Use this to configure proxies, TLS, or other transport-level behavior.

***

### headers?

```ts
headers?: Record<string, string>;
```

Defined in: [packages/web-api/src/WebClient.ts:68](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L68)

***

### logger?

```ts
logger?: Logger;
```

Defined in: [packages/web-api/src/WebClient.ts:57](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L57)

***

### logLevel?

```ts
logLevel?: LogLevel;
```

Defined in: [packages/web-api/src/WebClient.ts:58](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L58)

***

### maxRequestConcurrency?

```ts
maxRequestConcurrency?: number;
```

Defined in: [packages/web-api/src/WebClient.ts:59](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L59)

***

### rejectRateLimitedCalls?

```ts
rejectRateLimitedCalls?: boolean;
```

Defined in: [packages/web-api/src/WebClient.ts:67](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L67)

***

### retryConfig?

```ts
retryConfig?: RetryOptions;
```

Defined in: [packages/web-api/src/WebClient.ts:60](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L60)

***

### slackApiUrl?

```ts
slackApiUrl?: string;
```

Defined in: [packages/web-api/src/WebClient.ts:56](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L56)

The base URL requests are sent to. Often unchanged, but might be set for testing techniques.

See [https://docs.slack.dev/tools/node-slack-sdk/web-api/#custom-api-url](https://docs.slack.dev/tools/node-slack-sdk/web-api/#custom-api-url) for more information.

#### Default

```ts
https://slack.com/api/
```

***

### teamId?

```ts
teamId?: string;
```

Defined in: [packages/web-api/src/WebClient.ts:69](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L69)

***

### timeout?

```ts
timeout?: number;
```

Defined in: [packages/web-api/src/WebClient.ts:66](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L66)
