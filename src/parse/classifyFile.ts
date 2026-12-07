import type { FileKind } from '../model.js'
import { parseSectionPath } from '../utils/paths/index.js'

const cookbookYamlPattern = /^cookbooks\/([^/]+)\/cookbook\.yaml$/

const classifySection = (path: string): FileKind => {
  const ref = parseSectionPath(path)
  if (ref === null) return { kind: 'unknown' }
  return path.endsWith('.md') ? { kind: 'section-md', ref } : { kind: 'section-yaml', ref }
}

export const classifyFile = (path: string): FileKind => {
  if (path === 'redirects.yaml') return { kind: 'redirects' }
  const cookbook = cookbookYamlPattern.exec(path)?.[1]
  return cookbook === undefined ? classifySection(path) : { kind: 'cookbook-yaml', cookbook }
}
