import { maxDepth } from '../../utils/paths/index.js'
import type { Rule } from '../types.js'

export const maxDepthRule: Rule = (repo) =>
  [...repo.pages, ...repo.orphanYamls]
    .filter(({ ref }) => ref.path.length > maxDepth)
    .map(({ path, ref }) => ({
      path,
      rule: 'max-depth',
      message: `nesting depth ${ref.path.length} exceeds the maximum of ${maxDepth} below the cookbook`
    }))
