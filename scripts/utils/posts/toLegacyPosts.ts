import type { ApiCookbookRef, ApiPost } from '../api/types.js'
import type { LegacyPost } from './types.js'

const byId = (a: LegacyPost, b: LegacyPost): number => a.id.localeCompare(b.id)

const toLegacy = (name: string) => (post: ApiPost): LegacyPost => ({
  id: post.id,
  cookbook: name,
  user: post.user,
  body: post.body,
  tags: post.tags.map(({ name: tag }) => tag)
})

export const toLegacyPosts = (fetched: ReadonlyArray<{ ref: ApiCookbookRef; posts: ApiPost[] }>): LegacyPost[] =>
  fetched.flatMap(({ ref, posts }) => posts.map(toLegacy(ref.name))).sort(byId)
