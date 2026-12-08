import type { FileKind } from '../model.js'
import { isPostsPath, parseNodePath, parsePostPath } from '../utils/paths/index.js'

const cookbookYamlPattern = /^cookbooks\/([^/]+)\/cookbook\.yaml$/

const glossaryYamlPattern = /^cookbooks\/([^/]+)\/glossary\.yaml$/

const classifyNode = (path: string): FileKind => {
  const ref = parseNodePath(path)
  if (ref === null) return { kind: 'unknown' }
  return path.endsWith('.md') ? { kind: 'page-md', ref } : { kind: 'meta-yaml', ref }
}

const classifyPost = (path: string): FileKind => {
  const post = parsePostPath(path)
  return post === null ? { kind: 'unknown' } : { kind: 'post-md', ...post }
}

export const classifyFile = (path: string): FileKind => {
  if (path === 'redirects.yaml') return { kind: 'redirects' }
  if (path === 'authors.yaml') return { kind: 'authors' }
  if (isPostsPath(path)) return classifyPost(path)
  const cookbook = cookbookYamlPattern.exec(path)?.[1]
  if (cookbook !== undefined) return { kind: 'cookbook-yaml', cookbook }
  const glossary = glossaryYamlPattern.exec(path)?.[1]
  return glossary === undefined ? classifyNode(path) : { kind: 'glossary-yaml', cookbook: glossary }
}
