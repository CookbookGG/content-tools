import type { JSONSchema } from 'json-schema-to-ts'
import { slugPattern } from './slugPattern.js'

export const glossarySchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Glossary',
  type: 'object',
  properties: {
    intro: { type: 'string', minLength: 1, maxLength: 600 },
    terms: {
      type: 'array',
      minItems: 1,
      items: {
        type: 'object',
        properties: {
          term: { type: 'string', minLength: 1, maxLength: 60, pattern: '\\S' },
          aliases: {
            type: 'array',
            items: { type: 'string', minLength: 1, maxLength: 60, pattern: '\\S' },
            uniqueItems: true,
            maxItems: 12
          },
          definition: { type: 'string', minLength: 1, maxLength: 280, pattern: '\\S' },
          body: { type: 'string', minLength: 1 },
          see: {
            type: 'array',
            items: { type: 'string', minLength: 1 },
            uniqueItems: true,
            maxItems: 6
          },
          slug: { type: 'string', pattern: slugPattern },
          caseSensitive: { type: 'boolean' },
          link: { type: 'boolean' }
        },
        required: ['term', 'definition'],
        additionalProperties: false
      }
    }
  },
  required: ['terms'],
  additionalProperties: false
} as const satisfies JSONSchema
