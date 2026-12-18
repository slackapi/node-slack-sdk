[@slack/web-api](../index.md) / CanvasesGetContentArguments

# Interface: CanvasesGetContentArguments

Defined in: [packages/web-api/src/types/request/canvas.ts:99](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L99)

## Extends

- `CanvasID`
- `TokenOverridable`

## Properties

### canvas\_id

```ts
canvas_id: string;
```

Defined in: [packages/web-api/src/types/request/canvas.ts:6](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L6)

#### Description

Encoded ID of the canvas

#### Inherited from

`CanvasID.canvas_id`

***

### content\_type?

```ts
content_type?: "markdown" | "html";
```

Defined in: [packages/web-api/src/types/request/canvas.ts:101](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L101)

#### Description

Format in which to return the canvas content. Defaults to markdown.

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
