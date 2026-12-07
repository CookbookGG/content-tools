import type { ContentError, ParsedPost } from '../../model.js'
import type { Rule } from '../types.js'

const emptyBody = (post: ParsedPost): ContentError[] =>
  post.body.trim() === '' ? [{ path: post.path, rule: 'post-body', message: 'post body is empty' }] : []

export const postBodyRule: Rule = (repo) => repo.posts.flatMap(emptyBody)
