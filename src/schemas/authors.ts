import type { JSONSchema } from 'json-schema-to-ts'
import { slugPattern } from './slugPattern.js'

export const authorsSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Authors',
  type: 'object',
  propertyNames: { pattern: slugPattern },
  additionalProperties: {
    type: 'object',
    properties: {
      name: { type: 'string', minLength: 1, maxLength: 40 },
      avatar: { type: 'string', format: 'uri' },
      links: {
        type: 'object',
        properties: {
          twitch: { type: 'string', format: 'uri' },
          twitter: { type: 'string', format: 'uri' },
          youtube: { type: 'string', format: 'uri' },
          website: { type: 'string', format: 'uri' }
        },
        additionalProperties: false
      }
    },
    required: ['name'],
    additionalProperties: false
  }
} as const satisfies JSONSchema
