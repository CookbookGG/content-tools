import type { SectionRef } from '../../model.js'

const sectionPathPattern = /^cookbooks\/([^/]+)\/([^/]+)\/([^/]+)\.(?:md|yaml)$/

export const parseSectionPath = (rel: string): SectionRef | null => {
  const match = sectionPathPattern.exec(rel)
  return match ? { cookbook: match[1], guide: match[2], section: match[3] } : null
}
