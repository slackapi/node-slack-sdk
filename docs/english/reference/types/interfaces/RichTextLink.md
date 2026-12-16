[@slack/types](../index.md) / RichTextLink

# Interface: RichTextLink

Defined in: [block-kit/block-elements.ts:1220](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1220)

## Description

A link element for use in a rich text message.

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### style?

```ts
style?: RichTextStyle;
```

Defined in: [block-kit/extensions.ts:109](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L109)

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text?

```ts
text?: string;
```

Defined in: [block-kit/block-elements.ts:1228](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1228)

#### Description

The text to link.

***

### type

```ts
type: "link";
```

Defined in: [block-kit/block-elements.ts:1224](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1224)

#### Description

The type of element. In this case `type` is always `link`.

***

### unsafe?

```ts
unsafe?: boolean;
```

Defined in: [block-kit/block-elements.ts:1232](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1232)

#### Description

TODO: ?

***

### url

```ts
url: string;
```

Defined in: [block-kit/block-elements.ts:1236](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/block-elements.ts#L1236)

#### Description

URL to link to.
