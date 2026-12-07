import type { ErrorObject, ValidateFunction } from 'ajv'
import type { ContentError } from '../../model.js'
import type { Rule } from '../types.js'

const toError = (path: string) => ({ instancePath, message }: ErrorObject): ContentError => ({
  path,
  rule: 'schema',
  message: `${instancePath === '' ? '/' : instancePath} ${message ?? 'is invalid'}`
})

const checkAgainst = (validate: ValidateFunction, path: string, value: unknown): ContentError[] =>
  validate(value) ? [] : (validate.errors ?? []).map(toError(path))

export const schemaRule: Rule = (repo, v) => [
  ...repo.cookbooks.flatMap(({ path, value }) => checkAgainst(v.cookbook, path, value)),
  ...repo.pages.flatMap(({ meta }) => (meta ? checkAgainst(v.item, meta.path, meta.value) : [])),
  ...repo.folders.flatMap(({ meta }) => (meta ? checkAgainst(v.folder, meta.path, meta.value) : [])),
  ...(repo.redirects ? checkAgainst(v.redirects, repo.redirects.path, repo.redirects.value) : [])
]
