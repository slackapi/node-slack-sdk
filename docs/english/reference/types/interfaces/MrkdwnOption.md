[@slack/types](../index.md) / MrkdwnOption

# Interface: MrkdwnOption

Defined in: [block-kit/composition-objects.ts:90](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L90)

## Extends

- `OptionDescriptor`

## Properties

### description?

```ts
description?: PlainTextElement;
```

Defined in: [block-kit/composition-objects.ts:87](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L87)

#### Description

A [PlainTextElement](PlainTextElement.md) that defines a line of descriptive text shown below the `text` field.
Maximum length for the `text` within this field is 75 characters.

#### Inherited from

`OptionDescriptor.description`

***

### text

```ts
text: MrkdwnElement;
```

Defined in: [block-kit/composition-objects.ts:95](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L95)

#### Description

A [MrkdwnElement](MrkdwnElement.md) that defines the text shown in the option on the menu. To be used with
radio buttons and checkboxes. Maximum length for the `text` in this field is 75 characters.

***

### url?

```ts
url?: string;
```

Defined in: [block-kit/composition-objects.ts:82](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L82)

#### Description

Only available in overflow menus! A URL to load in the user's browser when the option is clicked.
Maximum length for this field is 3000 characters.

#### Inherited from

`OptionDescriptor.url`

***

### value?

```ts
value?: string;
```

Defined in: [block-kit/composition-objects.ts:77](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L77)

#### Description

A unique string value that will be passed to your app when this option is chosen.
Maximum length for this field is 75 characters.

#### Inherited from

`OptionDescriptor.value`
