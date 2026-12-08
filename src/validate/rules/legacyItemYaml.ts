import type { Rule } from '../types.js'

export const legacyItemYamlRule: Rule = (repo) =>
  repo.legacyItemYamls.map(({ path }) => ({
    path,
    rule: 'legacy-item-yaml',
    message: 'sibling .yaml next to a page is no longer read; move its fields (such as order) into the page frontmatter and delete this file'
  }))
