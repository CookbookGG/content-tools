import type { ContentError, ParsedPost } from '../../model.js'
import { isRecord } from '../../utils/guards/isRecord.js'
import { metaString } from '../../utils/posts/index.js'
import type { Rule } from '../types.js'

const knownAuthors = (value: unknown): Set<string> => new Set(isRecord(value) ? Object.keys(value) : [])

const unknownAuthor = (known: ReadonlySet<string>) => (post: ParsedPost): ContentError[] => {
  const author = metaString(post, 'author')
  return author === undefined || known.has(author)
    ? []
    : [{ path: post.path, rule: 'post-author', message: `author "${author}" is not listed in authors.yaml` }]
}

export const postAuthorRule: Rule = (repo) =>
  repo.posts.flatMap(unknownAuthor(knownAuthors(repo.authors?.value)))
