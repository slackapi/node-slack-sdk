[@slack/web-api](../index.md) / RichTextFile

# Interface: RichTextFile

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1088

## Description

Renders as a link to a Slack file.

## See

[File element reference](https://docs.slack.dev/reference/block-kit/block-elements/file-element).

## Extends

- [`RichTextStyleable`](RichTextStyleable.md)

## Properties

### file\_id

```ts
file_id: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1096

#### Description

The ID of the file to link to.

***

### is\_skill\_invocation?

```ts
is_skill_invocation?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1108

#### Description

Indicates whether this file element was inserted as a skill invocation.

***

### style?

```ts
style?: RichTextStyle;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:97

#### Description

A limited style object for styling rich text `text` elements.

#### Inherited from

[`RichTextStyleable`](RichTextStyleable.md).[`style`](RichTextStyleable.md#style)

***

### text?

```ts
text?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1100

#### Description

Title of the file.

***

### type

```ts
type: "file";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1092

#### Description

The type of object; in this case, "file".

***

### url?

```ts
url?: string;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:1104

#### Description

URL of the file.
