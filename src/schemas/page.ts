import type { JSONSchema } from 'json-schema-to-ts'

export const pageSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Page',
  type: 'object',
  properties: {
    title: { type: 'string', minLength: 1 },
    order: { type: 'integer' },
    description: { type: 'string', maxLength: 160 },
    authors: { type: 'array', items: { type: 'string', minLength: 1 } },
    updated: { type: 'string', format: 'date' },
    draft: { type: 'boolean' },
    glossaryLinks: { type: 'boolean' }
  },
  additionalProperties: false
} as const satisfies JSONSchema
