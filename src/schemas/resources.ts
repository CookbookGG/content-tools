import type { JSONSchema } from 'json-schema-to-ts'

export const resourcesSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Resources',
  type: 'object',
  properties: {
    resources: {
      type: 'array',
      minItems: 1,
      maxItems: 50,
      items: {
        type: 'object',
        properties: {
          title: { type: 'string', minLength: 1, maxLength: 80, pattern: '\\S' },
          url: { type: 'string', pattern: '^https://[^\\s/]+\\S*$' },
          description: { type: 'string', minLength: 1, maxLength: 200, pattern: '\\S' }
        },
        required: ['title', 'url'],
        additionalProperties: false
      }
    }
  },
  required: ['resources'],
  additionalProperties: false
} as const satisfies JSONSchema
