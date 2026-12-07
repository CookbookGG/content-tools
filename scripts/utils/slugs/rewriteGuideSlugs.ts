import type { CookbookMeta } from '../../../src/types.js'
import type { Rename } from './types.js'

const renamedGuide = (renames: Rename[], slug: string): string =>
  renames.find(({ fromRef }) => fromRef.guide === slug)?.toRef.guide ?? slug

export const rewriteGuideSlugs = (meta: CookbookMeta, renames: Rename[]): CookbookMeta => ({
  ...meta,
  ...(meta.guides ? { guides: meta.guides.map((guide) => ({ ...guide, slug: renamedGuide(renames, guide.slug) })) } : {})
})
