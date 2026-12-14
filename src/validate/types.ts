import type { ValidateFunction } from 'ajv'
import type { ContentError, ParsedRepo } from '../model.js'
import type { Authors, CookbookMeta, FolderMeta, GlossaryMeta, PostMeta, Redirects, ResourcesMeta, SectionMeta } from '../types.js'

export type Validators = {
  cookbook: ValidateFunction<CookbookMeta>
  folder: ValidateFunction<FolderMeta>
  page: ValidateFunction<SectionMeta>
  redirects: ValidateFunction<Redirects>
  post: ValidateFunction<PostMeta>
  authors: ValidateFunction<Authors>
  glossary: ValidateFunction<GlossaryMeta>
  resources: ValidateFunction<ResourcesMeta>
}

export type Rule = (repo: ParsedRepo, v: Validators) => ContentError[]
