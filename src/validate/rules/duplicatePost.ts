import type { ContentError, ParsedPost } from '../../model.js'
import { duplicatesBy } from '../../utils/arrays/index.js'
import { collapseWhitespace } from '../../utils/posts/index.js'
import type { Rule } from '../types.js'

const contentKey = ({ cookbook, body }: ParsedPost): string => `${cookbook}\u0000${collapseWhitespace(body)}`

const toErrors = ([first, ...rest]: ParsedPost[]): ContentError[] =>
  rest.map(({ path }) => ({
    path,
    rule: 'duplicate-post',
    message: `same body as ${first.path}`
  }))

export const duplicatePostRule: Rule = (repo) =>
  duplicatesBy(
    repo.posts.filter(({ body }) => collapseWhitespace(body) !== ''),
    contentKey
  ).flatMap(toErrors)
