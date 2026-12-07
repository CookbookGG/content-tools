import type { ParsedRepo } from '../../model.js'
import { duplicatesBy } from '../../utils/arrays/index.js'
import { isRecord } from '../../utils/guards/isRecord.js'
import { cookbookHref, guideHref, sectionHref } from '../../utils/paths/index.js'
import type { Rule } from '../types.js'

type Pair = { from: string; to: string }

const readPairs = (value: unknown): Pair[] =>
  Array.isArray(value)
    ? value.flatMap((entry: unknown) =>
        isRecord(entry) && typeof entry.from === 'string' && typeof entry.to === 'string'
          ? [{ from: entry.from, to: entry.to }]
          : []
      )
    : []

const knownTargets = (repo: ParsedRepo): Set<string> =>
  new Set([
    ...repo.cookbookSlugs.map(cookbookHref),
    ...repo.guides.map(guideHref),
    ...repo.sections.map(({ ref }) => sectionHref(ref))
  ])

const liveSections = (repo: ParsedRepo): Set<string> =>
  new Set(repo.sections.map(({ ref }) => sectionHref(ref)))

const pairErrors = (targets: Set<string>, live: Set<string>, { from, to }: Pair): string[] => [
  ...(from.startsWith('/') ? [] : [`from "${from}" must start with /`]),
  ...(to.startsWith('/') ? [] : [`to "${to}" must start with /`]),
  ...(from === to ? [`from and to are both "${from}"`] : []),
  ...(live.has(from) ? [`from "${from}" is a live section and would be shadowed`] : []),
  ...(to.startsWith('/') && !targets.has(to) ? [`to "${to}" does not match any cookbook, guide or section`] : [])
]

export const redirectsRule: Rule = (repo) => {
  const path = repo.redirects?.path
  if (path === undefined) return []
  const pairs = readPairs(repo.redirects?.value)
  const targets = knownTargets(repo)
  const live = liveSections(repo)
  const perPair = pairs.flatMap((pair) =>
    pairErrors(targets, live, pair).map((message) => ({ path, rule: 'redirects', message }))
  )
  const duplicates = duplicatesBy(pairs, ({ from }) => from).map((group) => ({
    path,
    rule: 'redirects',
    message: `from "${group[0].from}" is listed ${group.length} times`
  }))
  return [...perPair, ...duplicates]
}
