[@slack/web-api](../index.md) / CanvasesEditArguments

# Interface: CanvasesEditArguments

Defined in: [packages/web-api/src/types/request/canvas.ts:90](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L90)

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

### changes

```ts
changes: [Change, ...Change[]];
```

Defined in: [packages/web-api/src/types/request/canvas.ts:95](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L95)

#### Description

List of changes to apply on the specified canvas. The markdown content of each change is limited to
1 MiB (1,048,576 characters).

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
