import { convertDirectiveLines } from './convertDirectiveLines.js'
import { joinDanglingPrefix } from './joinDanglingPrefix.js'
import { padBlocks } from './padBlock.js'
import { removeTweetLines } from './removeTweetLines.js'
import { splitInlineDirectives } from './splitInlineDirectives.js'
import { stripDirectiveTemplates } from './stripDirectiveTemplates.js'
import type { MigrationResult } from './types.js'

const splitLines = (md: string): string[] => md.split('\n')

const joinLines = (lines: readonly string[]): string => lines.join('\n')

export const migrateMarkdown = (md: string): MigrationResult => {
  const joined = splitInlineDirectives(joinDanglingPrefix(splitLines(md)))
  const withoutTweets = removeTweetLines(joined)
  const { blocks, converted, unconvertible, normalized } = convertDirectiveLines(withoutTweets.lines)
  const stripped = stripDirectiveTemplates(joinLines(padBlocks(blocks)))
  return {
    text: stripped.text,
    converted,
    unconvertible,
    normalized,
    templatesRemoved: stripped.removed,
    tweetsRemoved: withoutTweets.removed
  }
}
