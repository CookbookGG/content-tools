import type { ParsedRepo } from '../../model.js'
import type { GlossaryMeta } from '../../types.js'
import type { Validators } from '../types.js'

export type CheckedGlossary = { cookbook: string; path: string; meta: GlossaryMeta }

export const validGlossaries = (repo: ParsedRepo, v: Validators): CheckedGlossary[] =>
  repo.glossaries.flatMap(({ cookbook, path, value }) =>
    v.glossary(value) ? [{ cookbook, path, meta: value }] : []
  )
