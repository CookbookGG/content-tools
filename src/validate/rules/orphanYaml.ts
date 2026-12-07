import type { Rule } from '../types.js'

export const orphanYamlRule: Rule = (repo) =>
  repo.orphanYamls.map(({ path }) => ({
    path,
    rule: 'orphan-yaml',
    message: 'no sibling .md file with the same name'
  }))
