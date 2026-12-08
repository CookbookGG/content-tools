import type { ParsedRepo } from '../../model.js'
import { glossaryHref } from '../glossary/glossaryHref.js'
import { cookbookHref, nodeHref } from './hrefs.js'

export const knownTargets = (repo: ParsedRepo): Set<string> =>
  new Set([
    ...repo.cookbookSlugs.map(cookbookHref),
    ...repo.folders.map(({ ref }) => nodeHref(ref)),
    ...repo.pages.map(({ ref }) => nodeHref(ref)),
    ...repo.glossaries.map(({ cookbook }) => glossaryHref(cookbook))
  ])
