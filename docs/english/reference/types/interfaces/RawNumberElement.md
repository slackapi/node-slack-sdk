[@slack/types](../index.md) / RawNumberElement

# Interface: RawNumberElement

Defined in: [block-kit/composition-objects.ts:201](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L201)

## Description

Defines an object containing a numeric value.

## Properties

### text

```ts
text: string;
```

Defined in: [block-kit/composition-objects.ts:213](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L213)

#### Description

The text used to display the value. The minimum length is 1 character.

***

### type

```ts
type: "raw_number";
```

Defined in: [block-kit/composition-objects.ts:205](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L205)

#### Description

The formatting to use for this numeric object.

***

### value

```ts
value: number;
```

Defined in: [block-kit/composition-objects.ts:209](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/composition-objects.ts#L209)

#### Description

The numeric value.
