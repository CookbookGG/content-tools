import type { ParsedRepo } from '../../../src/model.js'
import { isRecord } from '../../../src/utils/guards/isRecord.js'

const tagsOf = (value: unknown): string[] =>
  isRecord(value) && Array.isArray(value.tags) ? value.tags.filter((tag): tag is string => typeof tag === 'string') : []

export const cookbookTags = (repo: ParsedRepo, cookbook: string): string[] =>
  repo.posts.filter((post) => post.cookbook === cookbook).flatMap(({ meta }) => tagsOf(meta?.value))
