import type { FromSchema } from 'json-schema-to-ts'
import type { cookbookSchema, itemSchema, redirectsSchema } from './schemas/index.js'

export type CookbookMeta = FromSchema<typeof cookbookSchema>
export type SectionMeta = FromSchema<typeof itemSchema>
export type Redirects = FromSchema<typeof redirectsSchema>
