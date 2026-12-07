import type { JSONSchema } from 'json-schema-to-ts'

export const redirectsSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Redirects',
  type: 'array',
  items: {
    type: 'object',
    properties: {
      from: { type: 'string', minLength: 1 },
      to: { type: 'string', minLength: 1 }
    },
    required: ['from', 'to'],
    additionalProperties: false
  }
} as const satisfies JSONSchema
