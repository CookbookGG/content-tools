import type { ApiUser } from '../api/types.js'
import { toAuthorEntry, authorName } from './toAuthorEntry.js'
import { toAuthorKey } from './toAuthorKey.js'
import type { AuthorBook, LegacyPost } from './types.js'

const uniqueUsers = (posts: readonly LegacyPost[]): ApiUser[] =>
  [...new Map(posts.map(({ user }) => [user.id, user])).values()]

const byNameThenId = (a: ApiUser, b: ApiUser): number =>
  authorName(a).toLowerCase().localeCompare(authorName(b).toLowerCase()) || a.id.localeCompare(b.id)

const addUser = (book: AuthorBook, user: ApiUser): AuthorBook => {
  const key = toAuthorKey(authorName(user), new Set(Object.keys(book.entries)))
  return {
    keyOfUser: { ...book.keyOfUser, [user.id]: key },
    entries: { ...book.entries, [key]: toAuthorEntry(user) }
  }
}

export const buildAuthors = (posts: readonly LegacyPost[]): AuthorBook =>
  uniqueUsers(posts).sort(byNameThenId).reduce(addUser, { keyOfUser: {}, entries: {} })
