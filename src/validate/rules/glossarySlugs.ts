import type { ContentError } from '../../model.js'
import type { GlossaryEntry } from '../../types.js'
import { duplicatesBy } from '../../utils/arrays/index.js'
import { termSlug } from '../../utils/glossary/index.js'
import type { Rule } from '../types.js'
import { validGlossaries, type CheckedGlossary } from '../utils/validGlossaries.js'

const reservedPrefix = 'letter-'

const slugProblem = (entry: GlossaryEntry): string[] => {
  const slug = termSlug(entry)
  return [
    ...(slug === '' ? [`term "${entry.term}" has an empty anchor slug; set "slug"`] : []),
    ...(slug.startsWith(reservedPrefix)
      ? [`anchor slug "${slug}" of term "${entry.term}" must not start with "${reservedPrefix}"`]
      : [])
  ]
}

const duplicateSlugs = (entries: readonly GlossaryEntry[]): string[] =>
  duplicatesBy(entries, termSlug).map(
    (group) => `anchor slug "${termSlug(group[0])}" is used by ${group.map(({ term }) => `"${term}"`).join(', ')}`
  )

const toErrors = (path: string, messages: string[]): ContentError[] =>
  messages.map((message) => ({ path, rule: 'glossary-slug', message }))

const slugErrors = ({ path, meta }: CheckedGlossary): ContentError[] =>
  toErrors(path, [...meta.terms.flatMap(slugProblem), ...duplicateSlugs(meta.terms)])

export const glossarySlugsRule: Rule = (repo, v) => validGlossaries(repo, v).flatMap(slugErrors)
