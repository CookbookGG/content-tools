import type { CookbookMeta, FolderMeta, Redirects, SectionMeta } from './types.js'

export type RawFile = { path: string; text: string }

export type ContentError = { path: string; rule: string; message: string }

export type NodeRef = { cookbook: string; path: string[] }

export type FileKind =
  | { kind: 'cookbook-yaml'; cookbook: string }
  | { kind: 'page-md'; ref: NodeRef }
  | { kind: 'meta-yaml'; ref: NodeRef }
  | { kind: 'redirects' }
  | { kind: 'unknown' }

export type ParsedYaml = { path: string; value: unknown }

export type ParsedCookbook = ParsedYaml & { slug: string }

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

export type OrphanYaml = { path: string; ref: NodeRef }

export type ParsedRepo = {
  cookbookSlugs: string[]
  yamlPaths: string[]
  cookbooks: ParsedCookbook[]
  folders: ParsedFolder[]
  pages: ParsedPage[]
  orphanYamls: OrphanYaml[]
  redirects?: ParsedYaml
  errors: ContentError[]
}

export type ValidCookbook = { slug: string; path: string; meta: CookbookMeta }

export type ValidFolder = { ref: NodeRef; path: string; meta: FolderMeta }

export type ValidPage = {
  ref: NodeRef
  path: string
  body: string
  meta: SectionMeta
}

export type ValidRepo = {
  cookbooks: ValidCookbook[]
  folders: ValidFolder[]
  pages: ValidPage[]
  redirects: Redirects
}

export type ValidationResult =
  | { ok: true; repo: ValidRepo }
  | { ok: false; errors: ContentError[] }
