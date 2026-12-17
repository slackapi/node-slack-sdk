[@slack/types](../index.md) / ConfirmationDialog

# Interface: ConfirmationDialog

Defined in: [block-kit/composition-objects.ts:54](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L54)

## Description

Defines a dialog that adds a confirmation step to interactive elements.

## See

[Confirmation dialog object reference](https://docs.slack.dev/reference/block-kit/composition-objects/confirmation-dialog-object).

## Extends

- [`Confirm`](Confirm.md)

## Properties

### confirm?

```ts
confirm?: PlainTextElement;
```

Defined in: [block-kit/composition-objects.ts:36](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L36)

#### Description

A [PlainTextElement](PlainTextElement.md) text object to define the text of the button that confirms the action.
Maximum length for the `text` in this field is 30 characters.

#### Inherited from

[`Confirm`](Confirm.md).[`confirm`](Confirm.md#confirm)

***

### deny?

```ts
deny?: PlainTextElement;
```

Defined in: [block-kit/composition-objects.ts:41](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L41)

#### Description

A [PlainTextElement](PlainTextElement.md) text object to define the text of the button that cancels the action.
Maximum length for the `text` in this field is 30 characters.

#### Inherited from

[`Confirm`](Confirm.md).[`deny`](Confirm.md#deny)

***

### style?

```ts
style?: ColorScheme;
```

Defined in: [block-kit/composition-objects.ts:47](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L47)

#### Description

Defines the color scheme applied to the `confirm` button. A value of `danger` will display the button
with a red background on desktop, or red text on mobile. A value of `primary` will display the button with a green
background on desktop, or blue text on mobile. If this field is not provided, the default value will be `primary`.

#### Inherited from

[`Confirm`](Confirm.md).[`style`](Confirm.md#style)

***

### text

```ts
text: 
  | PlainTextElement
  | MrkdwnElement;
```

Defined in: [block-kit/composition-objects.ts:31](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L31)

#### Description

A [PlainTextElement](PlainTextElement.md) text object that defines the explanatory text that appears in the confirm
dialog. Maximum length for the `text` in this field is 300 characters.

#### Inherited from

[`Confirm`](Confirm.md).[`text`](Confirm.md#text)

***

### title?

```ts
title?: PlainTextElement;
```

Defined in: [block-kit/composition-objects.ts:26](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L26)

#### Description

A [PlainTextElement](PlainTextElement.md) text object that defines the dialog's title.
Maximum length for this field is 100 characters.

#### Inherited from

[`Confirm`](Confirm.md).[`title`](Confirm.md#title)
