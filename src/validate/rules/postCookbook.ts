import type { ContentError } from '../../model.js'
import { unique } from '../../utils/arrays/index.js'
import type { Rule } from '../types.js'

const missing = (cookbook: string): ContentError => ({
  path: `posts/${cookbook}`,
  rule: 'post-cookbook',
  message: `no cookbooks/${cookbook}/cookbook.yaml for these posts`
})

export const postCookbookRule: Rule = (repo) =>
  unique(repo.posts.map(({ cookbook }) => cookbook))
    .filter((cookbook) => !repo.yamlPaths.includes(`cookbooks/${cookbook}/cookbook.yaml`))
    .map(missing)
