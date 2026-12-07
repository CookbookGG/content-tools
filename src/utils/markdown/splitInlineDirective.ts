export type InlineDirective = { text: string; directiveLine: string }

const INLINE_DIRECTIVE = /^((?:>\s?)*)(.*?[^\s@])\s*@?((?:(?:gif|vid|tweet)\s*:\s*)+https?:\/\/.*)$/i
const DANGLING_DASH = /\s+[-\u2013\u2014]$/

export const splitInlineDirective = (line: string): InlineDirective | null => {
  const match = INLINE_DIRECTIVE.exec(line)
  if (!match) return null
  const [, quote, text, directive] = match
  return {
    text: `${quote}${text.replace(DANGLING_DASH, '')}`,
    directiveLine: `${quote}${directive}`
  }
}
