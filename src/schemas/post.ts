import type { JSONSchema } from 'json-schema-to-ts'
import { slugPattern } from './slugPattern.js'

export const postSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Post',
  type: 'object',
  properties: {
    date: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}Z)?$' },
    author: { type: 'string', pattern: slugPattern },
    tags: {
      type: 'array',
      items: { type: 'string', pattern: slugPattern },
      uniqueItems: true,
      maxItems: 12,
      default: []
    },
    draft: { type: 'boolean' },
    source: { type: 'string', maxLength: 120, pattern: '\\S' },
    glossaryLinks: { type: 'boolean' }
  },
  required: ['date', 'author'],
  additionalProperties: false
} as const satisfies JSONSchema
