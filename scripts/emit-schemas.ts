import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import {
  authorsSchema,
  cookbookSchema,
  folderSchema,
  glossarySchema,
  pageSchema,
  postSchema,
  redirectsSchema,
  resourcesSchema
} from '../src/schemas/index.js'

type NamedSchema = { name: string; schema: object }

const schemasDir = join(import.meta.dirname, '..', 'schemas')

const collectSchemas = (): NamedSchema[] => [
  { name: 'cookbook', schema: cookbookSchema },
  { name: 'folder', schema: folderSchema },
  { name: 'page', schema: pageSchema },
  { name: 'redirects', schema: redirectsSchema },
  { name: 'post', schema: postSchema },
  { name: 'authors', schema: authorsSchema },
  { name: 'glossary', schema: glossarySchema },
  { name: 'resources', schema: resourcesSchema }
]

const serialize = ({ name, schema }: NamedSchema) => ({
  path: join(schemasDir, `${name}.schema.json`),
  text: `${JSON.stringify(schema, null, 2)}\n`
})

const writeAll = (files: { path: string; text: string }[]) =>
  Promise.all(files.map(({ path, text }) => writeFile(path, text)))

await writeAll(collectSchemas().map(serialize))
