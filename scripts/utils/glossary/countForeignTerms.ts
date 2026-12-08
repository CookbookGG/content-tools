import { foldForm } from '../../../src/utils/glossary/index.js'
import { allCapsTokens } from './allCapsTokens.js'
import { countBy } from './countBy.js'

const wordsOf = (text: string): string[] => text.match(/[\p{L}\p{N}]+/gu) ?? []

export const countForeignTerms = (texts: readonly string[], terms: readonly string[]): [string, number][] =>
  countBy(texts.flatMap(wordsOf).map(foldForm).filter((word) => terms.includes(word)))

export const countCapsTokens = (texts: readonly string[]): [string, number][] => countBy(texts.flatMap(allCapsTokens))
