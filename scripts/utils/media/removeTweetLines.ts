import { lineContexts, parseDirectiveLine } from '../../../src/utils/markdown/index.js'

const isBlank = (line: string | undefined): boolean => line === undefined || line.trim() === ''

const isTweetAt = (lines: readonly string[], contexts: readonly string[]) => (index: number): boolean =>
  contexts[index] === 'text' && (parseDirectiveLine(lines[index] ?? '')?.kinds.includes('tweet') ?? false)

export const removeTweetLines = (lines: readonly string[]): { lines: string[]; removed: number } => {
  const isTweet = isTweetAt(lines, lineContexts(lines))
  const isOrphanBlank = (index: number): boolean =>
    index > 0 && isTweet(index - 1) && isBlank(lines[index]) && isBlank(lines[index - 2])
  const kept = lines.filter((_, index) => !isTweet(index) && !isOrphanBlank(index))
  return { lines: kept, removed: lines.filter((_, index) => isTweet(index)).length }
}
