[@slack/web-api](../index.md) / StaticSelect

# Interface: StaticSelect

Defined in: packages/types/dist/block-kit/block-elements.d.ts:306

## Description

This is the simplest form of select menu, with a static list of options passed in when defining the
element.

## See

 - [Select menu of static options reference](https://docs.slack.dev/reference/block-kit/block-elements/select-menu-element#static_select).
 - [This is an interactive component - see our guide to enabling interactivity](https://docs.slack.dev/interactivity/handling-user-interaction).

## Extends

- [`Actionable`](Actionable.md)
- [`Confirmable`](Confirmable.md)
- [`Focusable`](Focusable.md)
- [`Placeholdable`](Placeholdable.md)

## Properties

### action\_id?

```ts
action_id?: string;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:12

@description: An identifier for this action. You can use this when you receive an interaction payload to
[identify the source of the action](https://docs.slack.dev/interactivity/handling-user-interaction#payloads). Should be unique
among all other `action_id`s in the containing block. Maximum length for this field is 255 characters.

#### Inherited from

[`Actionable`](Actionable.md).[`action_id`](Actionable.md#action_id)

***

### confirm?

```ts
confirm?: ConfirmationDialog;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:21

#### Description

A [Confirm](Confirm.md) object that defines an optional confirmation dialog after the element is interacted
with.

#### Inherited from

[`Confirmable`](Confirmable.md).[`confirm`](Confirmable.md#confirm)

***

### focus\_on\_load?

```ts
focus_on_load?: boolean;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:36

#### Description

Indicates whether the element will be set to auto focus within the
[\`view\` object](https://docs.slack.dev/surfaces/modals). Only one element can be set to `true`.
Defaults to `false`.

#### Inherited from

[`Focusable`](Focusable.md).[`focus_on_load`](Focusable.md#focus_on_load)

***

### initial\_option?

```ts
initial_option?: PlainTextOption;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:315

#### Description

A single option that exactly matches one of the options within `options` or `option_groups`.
This option will be selected when the menu initially loads.

***

### option\_groups?

```ts
option_groups?: object[];
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:325

#### label

```ts
label: PlainTextElement;
```

#### options

```ts
options: PlainTextOption[];
```

#### Description

An array of option group objects. Maximum number of option groups is 100. If `options` is specified,
this field should not be.

***

### options?

```ts
options?: PlainTextOption[];
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:320

#### Description

An array of [PlainTextOption](PlainTextOption.md). Maximum number of options is 100. If `option_groups` is
specified, this field should not be.

***

### placeholder?

```ts
placeholder?: PlainTextElement;
```

Defined in: packages/types/dist/block-kit/extensions.d.ts:49

#### Description

A [PlainTextElement](PlainTextElement.md) object that defines the placeholder text shown on the element. Maximum
length for the `text` field in this object is 150 characters.

#### Inherited from

[`Placeholdable`](Placeholdable.md).[`placeholder`](Placeholdable.md#placeholder)

***

### show\_search\_input?

```ts
show_search_input?: boolean;
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:335

#### Description

Whether the menu shows a search input that filters the options as the user types. Set to `true` for
long lists of options. If omitted, the menu shows a search input until Slack changes the default between
January 13 and 20, 2027, after which it opens a standard list of options without one. The Slack mobile apps don't
use this field.

***

### type

```ts
type: "static_select";
```

Defined in: packages/types/dist/block-kit/block-elements.d.ts:310

#### Description

The type of element. In this case `type` is always `static_select`.

#### Overrides

[`Actionable`](Actionable.md).[`type`](Actionable.md#type)
