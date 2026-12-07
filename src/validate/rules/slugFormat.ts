import type { ContentError, NodeRef } from '../../model.js'
import { isValidSlug } from '../../utils/strings/index.js'
import { nodeDir } from '../../utils/paths/index.js'
import type { Rule } from '../types.js'

const slugError = (path: string, kind: string, slug: string): ContentError[] =>
  isValidSlug(slug)
    ? []
    : [{ path, rule: 'slug-format', message: `${kind} slug "${slug}" must match ^[a-z0-9]+(-[a-z0-9]+)*$` }]

const lastSegment = ({ path }: NodeRef): string => path[path.length - 1]

const segmentErrors = (filePath: string, { path }: NodeRef): ContentError[] =>
  path.flatMap((segment) => slugError(filePath, 'path', segment))

export const slugFormatRule: Rule = (repo) => [
  ...repo.cookbookSlugs.flatMap((slug) => slugError(`cookbooks/${slug}`, 'cookbook', slug)),
  ...repo.folders.flatMap(({ ref }) => slugError(nodeDir(ref), 'folder', lastSegment(ref))),
  ...repo.pages.flatMap(({ path, ref }) => slugError(path, 'page', lastSegment(ref))),
  ...repo.orphanYamls.flatMap(({ path, ref }) => segmentErrors(path, ref))
]
