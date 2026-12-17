[@slack/web-api](../index.md) / TaskUpdateChunk

# Interface: TaskUpdateChunk

Defined in: packages/types/dist/chunk.d.ts:40

Used for displaying task progress in a timeline-style UI.
https://docs.slack.dev/messaging/sending-and-scheduling-messages#text-streaming

## Extends

- [`Chunk`](Chunk.md)

## Properties

### details?

```ts
details?: string;
```

Defined in: packages/types/dist/chunk.d.ts:47

***

### hide\_title?

```ts
hide_title?: boolean;
```

Defined in: packages/types/dist/chunk.d.ts:44

***

### icon?

```ts
icon?: SlackIcon;
```

Defined in: packages/types/dist/chunk.d.ts:45

***

### id

```ts
id: string;
```

Defined in: packages/types/dist/chunk.d.ts:42

***

### output?

```ts
output?: string;
```

Defined in: packages/types/dist/chunk.d.ts:48

***

### sources?

```ts
sources?: URLSourceElement[];
```

Defined in: packages/types/dist/chunk.d.ts:49

***

### status

```ts
status: "error" | "pending" | "in_progress" | "complete";
```

Defined in: packages/types/dist/chunk.d.ts:46

***

### title

```ts
title: string;
```

Defined in: packages/types/dist/chunk.d.ts:43

***

### type

```ts
type: "task_update";
```

Defined in: packages/types/dist/chunk.d.ts:41

#### Overrides

[`Chunk`](Chunk.md).[`type`](Chunk.md#type)
