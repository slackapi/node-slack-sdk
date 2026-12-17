[@slack/types](../index.md) / KnownBlock

# Type Alias: KnownBlock

```ts
type KnownBlock = 
  | ActionsBlock
  | AlertBlock
  | AuthProviderBlock
  | CardBlock
  | CarouselBlock
  | ContainerBlock
  | ContextBlock
  | ContextActionsBlock
  | DataTableBlock
  | DataVisualizationBlock
  | DividerBlock
  | FileBlock
  | HeaderBlock
  | ImageBlock
  | InputBlock
  | LayoutBlock
  | MarkdownBlock
  | RichTextBlock
  | SectionBlock
  | TableBlock
  | TaskCardBlock
  | PlanBlock
  | VideoBlock;
```

Defined in: [block-kit/blocks.ts:59](https://github.com/slackapi/node-slack-sdk/blob/main/packages/types/src/block-kit/blocks.ts#L59)

A helper union type of all known Blocks, as listed out on the
[Blocks reference](https://docs.slack.dev/reference/block-kit/blocks).
