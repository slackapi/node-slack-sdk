[@slack/web-api](../index.md) / WebClientOptions

# Interface: WebClientOptions

Defined in: [packages/web-api/src/WebClient.ts:47](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L47)

## Properties

### allowAbsoluteUrls?

```ts
allowAbsoluteUrls?: boolean;
```

Defined in: [packages/web-api/src/WebClient.ts:75](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L75)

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

Defined in: [packages/web-api/src/WebClient.ts:63](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L63)

A custom `fetch` implementation conforming to the WHATWG Fetch standard.
Defaults to `globalThis.fetch`. Use this to configure proxies, TLS, or other transport-level behavior.

***

### headers?

```ts
headers?: Record<string, string>;
```

Defined in: [packages/web-api/src/WebClient.ts:66](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L66)

***

### logger?

```ts
logger?: Logger;
```

Defined in: [packages/web-api/src/WebClient.ts:55](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L55)

***

### logLevel?

```ts
logLevel?: LogLevel;
```

Defined in: [packages/web-api/src/WebClient.ts:56](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L56)

***

### maxRequestConcurrency?

```ts
maxRequestConcurrency?: number;
```

Defined in: [packages/web-api/src/WebClient.ts:57](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L57)

***

### rejectRateLimitedCalls?

```ts
rejectRateLimitedCalls?: boolean;
```

Defined in: [packages/web-api/src/WebClient.ts:65](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L65)

***

### retryConfig?

```ts
retryConfig?: RetryOptions;
```

Defined in: [packages/web-api/src/WebClient.ts:58](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L58)

***

### slackApiUrl?

```ts
slackApiUrl?: string;
```

Defined in: [packages/web-api/src/WebClient.ts:54](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L54)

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

Defined in: [packages/web-api/src/WebClient.ts:67](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L67)

***

### timeout?

```ts
timeout?: number;
```

Defined in: [packages/web-api/src/WebClient.ts:64](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/WebClient.ts#L64)
