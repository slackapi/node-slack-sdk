[@slack/web-api](../index.md) / RichTextCanvasUserMention

# Interface: RichTextCanvasUserMention

Defined in: packages/types/dist/block-kit/block-elements.d.ts:841

## Description

Renders as a user mention in canvas content.

## See

[Canvas user mention element reference](https://docs.slack.dev/reference/block-kit/block-elements/canvas-user-mention-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### style?

```ts
style?: object;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:75

#### bold?

```ts
bold?: boolean;
```

##### Description

When `true`, boldens the text in this element. Defaults to `false`.

#### code?

```ts
code?: boolean;
```

##### Description

When `true`, the text is preformatted in an inline code style. Defaults to `false.

#### italic?

```ts
italic?: boolean;
```

##### Description

When `true`, italicizes the text in this element. Defaults to `false`.

#### strike?

```ts
strike?: boolean;
```

##### Description

When `true`, strikes through the text in this element. Defaults to `false`.

#### underline?

```ts
underline?: boolean;
```

##### Description

When `true`, underlines the text in this element. Defaults to `false`.

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### thread\_id?

```ts
thread_id?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:853

#### Description

The ID of the thread.

***

### type

```ts
type: "canvas_user_mention";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:845

#### Description

The type of object; in this case, "canvas_user_mention".

***

### user\_id

```ts
user_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:849

#### Description

The ID of the user to mention within canvas content.
