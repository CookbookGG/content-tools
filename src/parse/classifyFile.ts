import type { FileKind } from '../model.js'
import { parseNodePath } from '../utils/paths/index.js'

const cookbookYamlPattern = /^cookbooks\/([^/]+)\/cookbook\.yaml$/

const classifyNode = (path: string): FileKind => {
  const ref = parseNodePath(path)
  if (ref === null) return { kind: 'unknown' }
  return path.endsWith('.md') ? { kind: 'page-md', ref } : { kind: 'meta-yaml', ref }
}

export const classifyFile = (path: string): FileKind => {
  if (path === 'redirects.yaml') return { kind: 'redirects' }
  const cookbook = cookbookYamlPattern.exec(path)?.[1]
  return cookbook === undefined ? classifyNode(path) : { kind: 'cookbook-yaml', cookbook }
}
