import { lineContexts } from './lineContexts.js'
import { parseDirectiveLine } from './parseDirectiveLine.js'
import type { FoundDirective } from './types.js'

const toFound = (contexts: readonly string[]) => (line: string, index: number): FoundDirective[] => {
  const directive = contexts[index] === 'text' ? parseDirectiveLine(line) : null
  return directive ? [{ line: index + 1, directive }] : []
}

export const findDirectiveLines = (md: string): FoundDirective[] => {
  const lines = md.split('\n')
  return lines.flatMap(toFound(lineContexts(lines)))
}
