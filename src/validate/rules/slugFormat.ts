import type { ContentError } from '../../model.js'
import { isValidSlug } from '../../utils/strings/index.js'
import type { Rule } from '../types.js'

const slugError = (path: string, kind: string, slug: string): ContentError[] =>
  isValidSlug(slug)
    ? []
    : [{ path, rule: 'slug-format', message: `${kind} slug "${slug}" must match ^[a-z0-9]+(-[a-z0-9]+)*$` }]

export const slugFormatRule: Rule = (repo) => [
  ...repo.cookbookSlugs.flatMap((slug) => slugError(`cookbooks/${slug}`, 'cookbook', slug)),
  ...repo.guides.flatMap(({ cookbook, guide }) => slugError(`cookbooks/${cookbook}/${guide}`, 'guide', guide)),
  ...repo.sections.flatMap(({ path, ref }) => slugError(path, 'section', ref.section)),
  ...repo.orphanYamls.flatMap(({ path, ref }) => slugError(path, 'section', ref.section))
]
