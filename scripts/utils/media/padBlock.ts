import type { Block } from './types.js'

const isBlankLine = (line: string | undefined): boolean => /^[\s>]*$/.test(line ?? '')

const isConverted = (block: Block | undefined): boolean => block?.quote !== undefined

const blankFor = (quote: string): string => quote.trim()

const padBefore = (previous: Block | undefined, quote: string): string[] =>
  previous && !isConverted(previous) && !isBlankLine(previous.lines[0]) ? [blankFor(quote)] : []

const padAfter = (next: Block | undefined, quote: string): string[] =>
  next && !isBlankLine(next.lines[0]) ? [blankFor(quote)] : []

export const padBlocks = (blocks: readonly Block[]): string[] =>
  blocks.flatMap((block, index) =>
    block.quote === undefined
      ? block.lines
      : [
          ...padBefore(blocks[index - 1], block.quote),
          ...block.lines,
          ...padAfter(blocks[index + 1], block.quote)
        ]
  )
