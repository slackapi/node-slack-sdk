[@slack/types](../index.md) / RichTextStyle

# Interface: RichTextStyle

Defined in: [block-kit/extensions.ts:83](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L83)

## Description

An object of optional boolean properties that dictate style: `bold`, `code`, `italic`, `strike`,
`highlight`, `client_highlight`, `underline`, and `unlink`.

## Properties

### bold?

```ts
bold?: boolean;
```

Defined in: [block-kit/extensions.ts:85](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L85)

#### Description

When `true`, boldens the text in this element. Defaults to `false`.

***

### client\_highlight?

```ts
client_highlight?: boolean;
```

Defined in: [block-kit/extensions.ts:87](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L87)

#### Description

When `true`, the client highlights the text in this element. Defaults to `false`.

***

### code?

```ts
code?: boolean;
```

Defined in: [block-kit/extensions.ts:89](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L89)

#### Description

When `true`, the text is preformatted in an inline code style. Defaults to `false`.

***

### highlight?

```ts
highlight?: boolean;
```

Defined in: [block-kit/extensions.ts:91](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L91)

#### Description

When `true`, highlights the text in this element. Defaults to `false`.

***

### italic?

```ts
italic?: boolean;
```

Defined in: [block-kit/extensions.ts:93](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L93)

#### Description

When `true`, italicizes the text in this element. Defaults to `false`.

***

### strike?

```ts
strike?: boolean;
```

Defined in: [block-kit/extensions.ts:95](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L95)

#### Description

When `true`, strikes through the text in this element. Defaults to `false`.

***

### underline?

```ts
underline?: boolean;
```

Defined in: [block-kit/extensions.ts:97](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L97)

#### Description

When `true`, underlines the text in this element. Defaults to `false`.

***

### unlink?

```ts
unlink?: boolean;
```

Defined in: [block-kit/extensions.ts:99](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/extensions.ts#L99)

#### Description

When `true`, the text in this element isn't turned into a link. Defaults to `false`.
