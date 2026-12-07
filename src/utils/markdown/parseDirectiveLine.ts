import type { DirectiveKind, DirectiveLine } from './types.js'

const DIRECTIVE_LINE = /^ {0,3}((?:>\s?)*)\s*[:@]?((?:(?:gif|vid|tweet)\s*:\s*)+)(.*)$/i
const KIND = /(gif|vid|tweet)/gi
const HTTP_URL = /^https?:\/\//i

const toKinds = (prefix: string): DirectiveKind[] =>
  [...prefix.matchAll(KIND)].map(([kind]) => kind.toLowerCase() as DirectiveKind)

const splitTokens = (rest: string): string[] => rest.split(/[,\s]+/).filter((token) => token !== '')

export const parseDirectiveLine = (line: string): DirectiveLine | null => {
  const match = DIRECTIVE_LINE.exec(line)
  if (!match) return null
  const [, quote, prefix, rest] = match
  const tokens = splitTokens(rest)
  return {
    quote,
    kinds: toKinds(prefix),
    urls: tokens.filter((token) => HTTP_URL.test(token)),
    invalid: tokens.filter((token) => !HTTP_URL.test(token))
  }
}
