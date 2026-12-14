import type { ContentError, ParsedRepo, ValidRepo, ValidationResult } from '../model.js'
import type { Authors, Redirects } from '../types.js'
import { compileValidators } from './compileValidators.js'
import { rules } from './rules/index.js'
import type { Validators } from './types.js'

const runRules = (repo: ParsedRepo, v: Validators): ContentError[] => [
  ...repo.errors,
  ...rules.flatMap((rule) => rule(repo, v))
]

const toValidRepo = (repo: ParsedRepo): ValidRepo => ({
  cookbooks: repo.cookbooks.map(({ slug, path, value }) => ({
    slug,
    path,
    meta: value as ValidRepo['cookbooks'][number]['meta']
  })),
  glossaries: repo.glossaries.map(({ cookbook, path, value }) => ({
    cookbook,
    path,
    meta: value as ValidRepo['glossaries'][number]['meta']
  })),
  resources: repo.resources.map(({ cookbook, path, value }) => ({
    cookbook,
    path,
    meta: value as ValidRepo['resources'][number]['meta']
  })),
  folders: repo.folders.map(({ ref, path, meta }) => ({
    ref,
    path,
    meta: (meta?.value ?? {}) as ValidRepo['folders'][number]['meta']
  })),
  pages: repo.pages.map(({ ref, path, body, meta }) => ({
    ref,
    path,
    body,
    meta: (meta?.value ?? {}) as ValidRepo['pages'][number]['meta']
  })),
  posts: repo.posts.map(({ cookbook, slug, path, body, meta }) => ({
    cookbook,
    slug,
    path,
    body,
    meta: (meta?.value ?? {}) as ValidRepo['posts'][number]['meta']
  })),
  authors: (repo.authors?.value ?? {}) as Authors,
  redirects: (repo.redirects?.value ?? []) as Redirects
})

export const validateRepo = (repo: ParsedRepo, v: Validators = compileValidators()): ValidationResult => {
  const errors = runRules(repo, v)
  return errors.length === 0 ? { ok: true, repo: toValidRepo(repo) } : { ok: false, errors }
}
