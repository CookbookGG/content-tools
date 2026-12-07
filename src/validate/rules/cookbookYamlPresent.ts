import type { Rule } from '../types.js'

export const cookbookYamlPresentRule: Rule = (repo) =>
  repo.cookbookSlugs.length === 0
    ? [{ path: 'cookbooks', rule: 'cookbook-yaml-present', message: 'no cookbooks found; expected cookbooks/<cookbook>/' }]
    : repo.cookbookSlugs
        .filter((slug) => !repo.yamlPaths.includes(`cookbooks/${slug}/cookbook.yaml`))
        .map((slug) => ({
          path: `cookbooks/${slug}`,
          rule: 'cookbook-yaml-present',
          message: 'missing cookbook.yaml'
        }))
