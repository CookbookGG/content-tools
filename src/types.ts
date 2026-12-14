import type { FromSchema } from 'json-schema-to-ts'
import type {
  authorsSchema,
  cookbookSchema,
  folderSchema,
  glossarySchema,
  pageSchema,
  postSchema,
  redirectsSchema,
  resourcesSchema
} from './schemas/index.js'

export type CookbookMeta = FromSchema<typeof cookbookSchema>
export type SectionMeta = FromSchema<typeof pageSchema>
export type FolderMeta = FromSchema<typeof folderSchema>
export type Redirects = FromSchema<typeof redirectsSchema>
export type PostMeta = FromSchema<typeof postSchema>
export type Authors = FromSchema<typeof authorsSchema>
export type GlossaryMeta = FromSchema<typeof glossarySchema>
export type GlossaryEntry = GlossaryMeta['terms'][number]
export type ResourcesMeta = FromSchema<typeof resourcesSchema>
export type ResourceEntry = ResourcesMeta['resources'][number]
