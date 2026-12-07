import { lineContexts, splitInlineDirective } from '../../../src/utils/markdown/index.js'

export const splitInlineDirectives = (lines: readonly string[]): string[] => {
  const contexts = lineContexts(lines)
  return lines.flatMap((line, index) => {
    const inline = contexts[index] === 'text' ? splitInlineDirective(line) : null
    return inline ? [inline.text, inline.directiveLine] : [line]
  })
}
