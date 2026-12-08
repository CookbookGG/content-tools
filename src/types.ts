import type { FromSchema } from 'json-schema-to-ts'
import type {
  authorsSchema,
  cookbookSchema,
  folderSchema,
  pageSchema,
  postSchema,
  redirectsSchema
} from './schemas/index.js'

export type CookbookMeta = FromSchema<typeof cookbookSchema>
export type SectionMeta = FromSchema<typeof pageSchema>
export type FolderMeta = FromSchema<typeof folderSchema>
export type Redirects = FromSchema<typeof redirectsSchema>
export type PostMeta = FromSchema<typeof postSchema>
export type Authors = FromSchema<typeof authorsSchema>
