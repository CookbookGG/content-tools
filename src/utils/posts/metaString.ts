import { isRecord } from '../guards/isRecord.js'
import type { ParsedPost } from '../../model.js'

export const metaString = (post: ParsedPost, key: string): string | undefined => {
  const value = post.meta?.value
  const field = isRecord(value) ? value[key] : undefined
  return typeof field === 'string' ? field : undefined
}
