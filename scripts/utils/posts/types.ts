import type { ApiUser } from '../api/types.js'
import type { MigrationResult } from '../media/types.js'

export type LegacyPost = {
  id: string
  cookbook: string
  user: ApiUser
  body: string
  tags: string[]
}

export type AuthorLinks = Partial<Record<'twitch' | 'twitter' | 'youtube' | 'website', string>>

export type AuthorEntry = { name: string; links?: AuthorLinks }

export type AuthorBook = {
  keyOfUser: Record<string, string>
  entries: Record<string, AuthorEntry>
}

export type PostFile = { path: string; text: string }

export type BuiltPost = {
  post: LegacyPost
  authorKey: string
  file: PostFile
  migration: MigrationResult
  tags: string[]
  droppedTags: string[]
  truncatedTags: number
}

export type Duplicate = { path: string; of: string }

export type PostsReportInput = {
  rawPosts: readonly LegacyPost[]
  contentCookbooks: readonly string[]
  authorBook: AuthorBook
  built: readonly BuiltPost[]
  empty: readonly BuiltPost[]
  duplicates: readonly Duplicate[]
  kept: readonly BuiltPost[]
}
