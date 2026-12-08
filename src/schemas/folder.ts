import type { JSONSchema } from 'json-schema-to-ts'

export const folderSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Folder',
  type: 'object',
  properties: {
    title: { type: 'string', minLength: 1 },
    order: { type: 'integer' },
    description: { type: 'string', maxLength: 160 }
  },
  additionalProperties: false
} as const satisfies JSONSchema
