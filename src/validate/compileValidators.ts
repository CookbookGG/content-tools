import { Ajv } from 'ajv'
import addFormats from 'ajv-formats'
import {
  authorsSchema,
  cookbookSchema,
  folderSchema,
  glossarySchema,
  pageSchema,
  postSchema,
  redirectsSchema,
  resourcesSchema
} from '../schemas/index.js'
import type { Validators } from './types.js'

const createAjv = (): Ajv => {
  const ajv = new Ajv({ allErrors: true, strict: false })
  addFormats.default(ajv)
  return ajv
}

export const compileValidators = (): Validators => {
  const ajv = createAjv()
  return {
    cookbook: ajv.compile(cookbookSchema as object),
    folder: ajv.compile(folderSchema as object),
    page: ajv.compile(pageSchema as object),
    redirects: ajv.compile(redirectsSchema as object),
    post: ajv.compile(postSchema as object),
    authors: ajv.compile(authorsSchema as object),
    glossary: ajv.compile(glossarySchema as object),
    resources: ajv.compile(resourcesSchema as object)
  } as Validators
}
