import type { Rule } from '../types.js'

export const orphanYamlRule: Rule = (repo) =>
  repo.orphanYamls.map(({ path }) => ({
    path,
    rule: 'orphan-yaml',
    message: 'no sibling .md file or folder with the same name'
  }))
