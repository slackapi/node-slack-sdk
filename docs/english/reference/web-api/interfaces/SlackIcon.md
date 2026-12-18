[@slack/web-api](../index.md) / SlackIcon

# Interface: SlackIcon

Defined in: packages/types/dist/block-kit/composition-objects.d.ts:277

## Description

Defines an object containing Slack icon information to be used in a card block or task card block.

## See

[Slack icon object reference](https://docs.slack.dev/reference/block-kit/composition-objects/slack-icon-object).

## Properties

### name

```ts
name: 
  | "file"
  | "code"
  | "image"
  | "link"
  | "tag"
  | "user"
  | "info"
  | "warning"
  | "archive"
  | "book"
  | "bookmark"
  | "bot"
  | "bug"
  | "calendar"
  | "call"
  | "caret-left"
  | "caret-right"
  | "check"
  | "clipboard"
  | "comment"
  | "compass"
  | "copy"
  | "cube"
  | "download"
  | "edit"
  | "email"
  | "eye-closed"
  | "eye-open"
  | "flag"
  | "folder"
  | "gear"
  | "globe"
  | "heart"
  | "help"
  | "key"
  | "lightbulb"
  | "map"
  | "mobile"
  | "new-window"
  | "pin"
  | "plus"
  | "refine"
  | "refresh"
  | "rocket"
  | "save"
  | "screen"
  | "share"
  | "sparkle"
  | "star"
  | "star-filled"
  | "thumbs-down"
  | "thumbs-up"
  | "trash"
  | "upload";
```

Defined in: packages/types/dist/block-kit/composition-objects.d.ts:290

#### Description

One of the following: `archive`, `book`, `bookmark`, `bot`, `bug`, `calendar`, `call`, `caret-left`,
`caret-right`, `check`, `clipboard`, `code`, `comment`, `compass`, `copy`, `cube`, `download`, `edit`, `email`,
`eye-closed`, `eye-open`, `file`, `flag`, `folder`, `gear`, `globe`, `heart`, `help`, `image`, `info`, `key`,
`lightbulb`, `link`, `map`, `mobile`, `new-window`, `pin`, `plus`, `refine`, `refresh`, `rocket`, `save`,
`screen`, `share`, `sparkle`, `star`, `star-filled`, `tag`, `thumbs-down`, `thumbs-up`, `trash`, `upload`, `user`,
`warning`

***

### type

```ts
type: "icon";
```

Defined in: packages/types/dist/block-kit/composition-objects.d.ts:281

#### Description

Always `icon`.
