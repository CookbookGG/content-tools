import type { ValidateFunction } from 'ajv'
import type { ContentError, ParsedRepo } from '../model.js'
import type { CookbookMeta, Redirects, SectionMeta } from '../types.js'

export type Validators = {
  cookbook: ValidateFunction<CookbookMeta>
  item: ValidateFunction<SectionMeta>
  redirects: ValidateFunction<Redirects>
}

export type Rule = (repo: ParsedRepo, v: Validators) => ContentError[]
