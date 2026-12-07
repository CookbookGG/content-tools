import type { ValidateFunction } from 'ajv'
import type { ContentError, ParsedRepo } from '../model.js'
import type { Authors, CookbookMeta, FolderMeta, PostMeta, Redirects, SectionMeta } from '../types.js'

export type Validators = {
  cookbook: ValidateFunction<CookbookMeta>
  folder: ValidateFunction<FolderMeta>
  item: ValidateFunction<SectionMeta>
  redirects: ValidateFunction<Redirects>
  post: ValidateFunction<PostMeta>
  authors: ValidateFunction<Authors>
}

export type Rule = (repo: ParsedRepo, v: Validators) => ContentError[]
