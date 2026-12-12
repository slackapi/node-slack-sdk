[@slack/web-api](../index.md) / RichTextStyle

# Interface: RichTextStyle

Defined in: packages/types/dist/block-kit/extensions.d.ts:72

## Description

An object of optional boolean properties that dictate style: `bold`, `code`, `italic`, `strike`,
`highlight`, `client_highlight`, `underline`, and `unlink`.

## Properties

### bold?

```ts
bold?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:74

#### Description

When `true`, boldens the text in this element. Defaults to `false`.

***

### client\_highlight?

```ts
client_highlight?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:76

#### Description

When `true`, the client highlights the text in this element. Defaults to `false`.

***

### code?

```ts
code?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:78

#### Description

When `true`, the text is preformatted in an inline code style. Defaults to `false`.

***

### highlight?

```ts
highlight?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:80

#### Description

When `true`, highlights the text in this element. Defaults to `false`.

***

### italic?

```ts
italic?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:82

#### Description

When `true`, italicizes the text in this element. Defaults to `false`.

***

### strike?

```ts
strike?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:84

#### Description

When `true`, strikes through the text in this element. Defaults to `false`.

***

### underline?

```ts
underline?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:86

#### Description

When `true`, underlines the text in this element. Defaults to `false`.

***

### unlink?

```ts
unlink?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:88

#### Description

When `true`, the text in this element isn't turned into a link. Defaults to `false`.
