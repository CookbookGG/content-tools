import type { SectionRef } from '../../../src/model.js'
import { cleanSlug } from '../../../src/utils/strings/index.js'
import { parseSectionPath } from '../../../src/utils/paths/index.js'
import type { Rename } from './types.js'

const cleanRef = (ref: SectionRef, typos: Record<string, string>): SectionRef => ({
  cookbook: ref.cookbook,
  guide: cleanSlug(ref.guide, typos),
  section: cleanSlug(ref.section, typos)
})

const extensionOf = (path: string): string => path.slice(path.lastIndexOf('.'))

const toPath = ({ cookbook, guide, section }: SectionRef, extension: string): string =>
  `cookbooks/${cookbook}/${guide}/${section}${extension}`

const isChanged = (fromRef: SectionRef, toRef: SectionRef): boolean =>
  fromRef.guide !== toRef.guide || fromRef.section !== toRef.section

const planRename = (typos: Record<string, string>) => (path: string): Rename[] => {
  const fromRef = parseSectionPath(path)
  if (fromRef === null) return []
  const toRef = cleanRef(fromRef, typos)
  return isChanged(fromRef, toRef) ? [{ from: path, to: toPath(toRef, extensionOf(path)), fromRef, toRef }] : []
}

export const planRenames = (paths: string[], typos: Record<string, string>): Rename[] =>
  paths.flatMap(planRename(typos))
