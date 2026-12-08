import { lineContexts } from './lineContexts.js'
import { parseDirectiveLine } from './parseDirectiveLine.js'
import { splitInlineDirective } from './splitInlineDirective.js'
import type { DirectiveLine, FoundDirective } from './types.js'

const directiveOf = (line: string): DirectiveLine | null => {
  const inline = splitInlineDirective(line)
  return parseDirectiveLine(inline ? inline.directiveLine : line)
}

const toFound = (contexts: readonly string[]) => (line: string, index: number): FoundDirective[] => {
  const directive = contexts[index] === 'text' ? directiveOf(line) : null
  return directive ? [{ line: index + 1, directive }] : []
}

export const findDirectiveLines = (md: string): FoundDirective[] => {
  const lines = md.split('\n')
  return lines.flatMap(toFound(lineContexts(lines)))
}
