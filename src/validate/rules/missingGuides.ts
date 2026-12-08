import type { ContentError, ParsedCookbook, ParsedRepo } from '../../model.js'
import { isRecord } from '../../utils/guards/isRecord.js'
import type { Rule } from '../types.js'

const listedSlugs = ({ value }: ParsedCookbook): string[] =>
  isRecord(value) && Array.isArray(value.guides)
    ? value.guides.flatMap((guide: unknown) =>
        isRecord(guide) && typeof guide.slug === 'string' ? [guide.slug] : []
      )
    : []

const missingError = (cookbook: ParsedCookbook, slug: string): ContentError => ({
  path: cookbook.path,
  rule: 'missing-guide',
  message: `"${slug}" is listed but cookbooks/${cookbook.slug} has no folder or page named ${slug}`
})

const rootSlugs = (repo: ParsedRepo, cookbook: string): Set<string> =>
  new Set(
    [...repo.folders, ...repo.pages]
      .filter(({ ref }) => ref.cookbook === cookbook && ref.path.length === 1)
      .map(({ ref }) => ref.path[0])
  )

export const missingGuidesRule: Rule = (repo) =>
  repo.cookbooks.flatMap((cookbook) => {
    const existing = rootSlugs(repo, cookbook.slug)
    return listedSlugs(cookbook)
      .filter((slug) => !existing.has(slug))
      .map((slug) => missingError(cookbook, slug))
  })
