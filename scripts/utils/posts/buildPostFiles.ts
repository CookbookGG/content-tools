import { unique } from '../../../src/utils/arrays/index.js'
import { migrateMarkdown } from '../media/migrateMarkdown.js'
import { normalizeTag } from './normalizeTag.js'
import { toPostFile } from './toPostFile.js'
import type { AuthorBook, BuiltPost, LegacyPost } from './types.js'

const MAX_TAGS = 12

const normalizeLineEndings = (text: string): string => text.replace(/\r\n?/g, '\n')

const buildPost = (book: AuthorBook) => (post: LegacyPost): BuiltPost => {
  const migration = migrateMarkdown(normalizeLineEndings(post.body))
  const normalized = post.tags.map(normalizeTag)
  const distinct = unique(normalized.filter((tag) => tag !== ''))
  const tags = distinct.slice(0, MAX_TAGS)
  const authorKey = book.keyOfUser[post.user.id]
  return {
    post,
    authorKey,
    migration,
    tags,
    droppedTags: post.tags.filter((_, index) => normalized[index] === ''),
    truncatedTags: distinct.length - tags.length,
    file: toPostFile(post, authorKey, tags, migration.text.trim())
  }
}

export const buildPostFiles = (posts: readonly LegacyPost[], book: AuthorBook): BuiltPost[] =>
  posts.map(buildPost(book))
