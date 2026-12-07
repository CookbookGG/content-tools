import type { JSONSchema } from 'json-schema-to-ts'
import { slugPattern } from './slugPattern.js'

export const cookbookSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Cookbook',
  type: 'object',
  properties: {
    title: { type: 'string', minLength: 1 },
    banner: { type: 'string', format: 'uri' },
    avatar: { type: 'string', format: 'uri' },
    hidden: { type: 'boolean' },
    description: { type: 'string', maxLength: 300 },
    guides: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          slug: { type: 'string', pattern: slugPattern },
          title: { type: 'string', minLength: 1 }
        },
        required: ['slug', 'title'],
        additionalProperties: false
      }
    }
  },
  required: ['title'],
  additionalProperties: false
} as const satisfies JSONSchema
