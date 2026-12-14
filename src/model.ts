import type { Authors, CookbookMeta, FolderMeta, GlossaryMeta, PostMeta, Redirects, ResourcesMeta, SectionMeta } from './types.js'

export type RawFile = { path: string; text: string }

export type ContentError = { path: string; rule: string; message: string }

export type NodeRef = { cookbook: string; path: string[] }

export type FileKind =
  | { kind: 'cookbook-yaml'; cookbook: string }
  | { kind: 'glossary-yaml'; cookbook: string }
  | { kind: 'resources-yaml'; cookbook: string }
  | { kind: 'page-md'; ref: NodeRef }
  | { kind: 'meta-yaml'; ref: NodeRef }
  | { kind: 'redirects' }
  | { kind: 'post-md'; cookbook: string; slug: string; day: string }
  | { kind: 'authors' }
  | { kind: 'unknown' }

export type ParsedYaml = { path: string; value: unknown }

export type ParsedCookbook = ParsedYaml & { slug: string }

export type ParsedGlossary = ParsedYaml & { cookbook: string }

export type ParsedResources = ParsedYaml & { cookbook: string }

export type ParsedPage = {
  ref: NodeRef
  path: string
  body: string
  meta?: ParsedYaml
}

export type ParsedFolder = {
  ref: NodeRef
  path: string
  meta?: ParsedYaml
}

export type ParsedPost = {
  cookbook: string
  slug: string
  day: string
  path: string
  body: string
  meta?: ParsedYaml
}

export type OrphanYaml = { path: string; ref: NodeRef }

export type LegacyItemYaml = { path: string; ref: NodeRef }

export type ParsedRepo = {
  cookbookSlugs: string[]
  yamlPaths: string[]
  cookbooks: ParsedCookbook[]
  glossaries: ParsedGlossary[]
  resources: ParsedResources[]
  folders: ParsedFolder[]
  pages: ParsedPage[]
  posts: ParsedPost[]
  authors?: ParsedYaml
  orphanYamls: OrphanYaml[]
  legacyItemYamls: LegacyItemYaml[]
  redirects?: ParsedYaml
  errors: ContentError[]
}

export type ValidCookbook = { slug: string; path: string; meta: CookbookMeta }

export type ValidGlossary = { cookbook: string; path: string; meta: GlossaryMeta }

export type ValidResources = { cookbook: string; path: string; meta: ResourcesMeta }

export type ValidFolder = { ref: NodeRef; path: string; meta: FolderMeta }

export type ValidPage = {
  ref: NodeRef
  path: string
  body: string
  meta: SectionMeta
}

export type ValidPost = {
  cookbook: string
  slug: string
  path: string
  body: string
  meta: PostMeta
}

export type ValidRepo = {
  cookbooks: ValidCookbook[]
  glossaries: ValidGlossary[]
  resources: ValidResources[]
  folders: ValidFolder[]
  pages: ValidPage[]
  posts: ValidPost[]
  authors: Authors
  redirects: Redirects
}

export type ValidationResult =
  | { ok: true; repo: ValidRepo }
  | { ok: false; errors: ContentError[] }
