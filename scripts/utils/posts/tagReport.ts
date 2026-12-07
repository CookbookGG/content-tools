import { groupBy, unique } from '../../../src/utils/arrays/index.js'
import { normalizeTag } from './normalizeTag.js'
import type { BuiltPost } from './types.js'

export type TagMerge = { normalized: string; originals: string[] }

const originalTags = (built: readonly BuiltPost[]): string[] =>
  unique(built.flatMap(({ post }) => post.tags)).sort()

export const tagMerges = (built: readonly BuiltPost[]): TagMerge[] =>
  Object.entries(groupBy(originalTags(built), normalizeTag))
    .filter(([normalized, originals]) => normalized !== '' && originals.length > 1)
    .map(([normalized, originals]) => ({ normalized, originals }))

export const tagCounts = (built: readonly BuiltPost[]): { before: number; after: number } => ({
  before: originalTags(built).length,
  after: unique(built.flatMap(({ tags }) => tags)).length
})

export const formatTagMerge = ({ normalized, originals }: TagMerge): string =>
  `${normalized} <- ${originals.map((name) => JSON.stringify(name)).join(', ')}`
