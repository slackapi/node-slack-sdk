[@slack/web-api](../index.md) / CanvasesSectionsLookupArguments

# Interface: CanvasesSectionsLookupArguments

Defined in: [packages/web-api/src/types/request/canvas.ts:81](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L81)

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

### criteria

```ts
criteria: Criteria;
```

Defined in: [packages/web-api/src/types/request/canvas.ts:83](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/canvas.ts#L83)

#### Description

Filtering criteria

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
