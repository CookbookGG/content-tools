import type { CookbookMeta, Redirects, SectionMeta } from './types.js'

export type RawFile = { path: string; text: string }

export type ContentError = { path: string; rule: string; message: string }

export type SectionRef = { cookbook: string; guide: string; section: string }

export type GuideRef = { cookbook: string; guide: string }

export type FileKind =
  | { kind: 'cookbook-yaml'; cookbook: string }
  | { kind: 'section-md'; ref: SectionRef }
  | { kind: 'section-yaml'; ref: SectionRef }
  | { kind: 'redirects' }
  | { kind: 'unknown' }

export type ParsedYaml = { path: string; value: unknown }

export type ParsedCookbook = ParsedYaml & { slug: string }

export type ParsedSection = {
  ref: SectionRef
  path: string
  body: string
  meta?: ParsedYaml
}

export type OrphanYaml = { path: string; ref: SectionRef }

export type ParsedRepo = {
  cookbookSlugs: string[]
  yamlPaths: string[]
  cookbooks: ParsedCookbook[]
  guides: GuideRef[]
  sections: ParsedSection[]
  orphanYamls: OrphanYaml[]
  redirects?: ParsedYaml
  errors: ContentError[]
}

export type ValidCookbook = { slug: string; path: string; meta: CookbookMeta }

export type ValidSection = {
  ref: SectionRef
  path: string
  body: string
  meta: SectionMeta
}

export type ValidRepo = {
  cookbooks: ValidCookbook[]
  sections: ValidSection[]
  redirects: Redirects
}

export type ValidationResult =
  | { ok: true; repo: ValidRepo }
  | { ok: false; errors: ContentError[] }
