import type { ContentError, ParsedRepo, ValidRepo, ValidationResult } from '../model.js'
import type { Redirects } from '../types.js'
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
  sections: repo.sections.map(({ ref, path, body, meta }) => ({
    ref,
    path,
    body,
    meta: (meta?.value ?? {}) as ValidRepo['sections'][number]['meta']
  })),
  redirects: (repo.redirects?.value ?? []) as Redirects
})

export const validateRepo = (repo: ParsedRepo, v: Validators = compileValidators()): ValidationResult => {
  const errors = runRules(repo, v)
  return errors.length === 0 ? { ok: true, repo: toValidRepo(repo) } : { ok: false, errors }
}
