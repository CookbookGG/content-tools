import type { LegacyRef } from './legacyRef.js'
import { cleanSlug } from '../../../src/utils/strings/index.js'
import { parseLegacyPath } from './legacyRef.js'
import type { Rename } from './types.js'

const cleanRef = (ref: LegacyRef, typos: Record<string, string>): LegacyRef => ({
  cookbook: ref.cookbook,
  guide: cleanSlug(ref.guide, typos),
  section: cleanSlug(ref.section, typos)
})

const extensionOf = (path: string): string => path.slice(path.lastIndexOf('.'))

const toPath = ({ cookbook, guide, section }: LegacyRef, extension: string): string =>
  `cookbooks/${cookbook}/${guide}/${section}${extension}`

const isChanged = (fromRef: LegacyRef, toRef: LegacyRef): boolean =>
  fromRef.guide !== toRef.guide || fromRef.section !== toRef.section

const planRename = (typos: Record<string, string>) => (path: string): Rename[] => {
  const fromRef = parseLegacyPath(path)
  if (fromRef === null) return []
  const toRef = cleanRef(fromRef, typos)
  return isChanged(fromRef, toRef) ? [{ from: path, to: toPath(toRef, extensionOf(path)), fromRef, toRef }] : []
}

export const planRenames = (paths: string[], typos: Record<string, string>): Rename[] =>
  paths.flatMap(planRename(typos))
