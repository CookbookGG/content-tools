import type { ContentError, ParsedCookbook } from '../../model.js'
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
  message: `guide "${slug}" is listed but cookbooks/${cookbook.slug}/${slug} has no sections`
})

export const missingGuidesRule: Rule = (repo) =>
  repo.cookbooks.flatMap((cookbook) => {
    const existing = new Set(repo.guides.filter((g) => g.cookbook === cookbook.slug).map((g) => g.guide))
    return listedSlugs(cookbook)
      .filter((slug) => !existing.has(slug))
      .map((slug) => missingError(cookbook, slug))
  })
