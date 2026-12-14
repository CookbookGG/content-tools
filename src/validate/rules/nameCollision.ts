import type { ContentError, ParsedFolder, ParsedPage } from '../../model.js'
import { nodeDir, nodeKey } from '../../utils/paths/index.js'
import type { Rule } from '../types.js'

const collision = (pageKeys: ReadonlySet<string>) => ({ ref }: ParsedFolder): ContentError[] =>
  pageKeys.has(nodeKey(ref))
    ? [{ path: nodeDir(ref), rule: 'name-collision', message: 'a folder and a page share this name in the same directory' }]
    : []

const reserved = ({ ref, path }: ParsedPage): ContentError[] =>
  ref.path.length === 1 && ref.path[0] === 'cookbook'
    ? [{ path, rule: 'reserved-name', message: '"cookbook" is reserved for cookbook.yaml and cannot be a root page' }]
    : []

const reservedRootNames: Readonly<Record<string, string>> = {
  clips: '"clips" is reserved for the posts feed and cannot be a root folder or page',
  glossary: '"glossary" is reserved for the cookbook glossary and cannot be a root folder or page',
  resources: '"resources" is reserved for the cookbook resources and cannot be a root folder or page'
}

const reservedRoot = ({ ref }: ParsedFolder | ParsedPage, path: string): ContentError[] =>
  ref.path.length === 1 && Object.hasOwn(reservedRootNames, ref.path[0])
    ? [{ path, rule: 'reserved-name', message: reservedRootNames[ref.path[0]] }]
    : []

export const nameCollisionRule: Rule = (repo) => [
  ...repo.folders.flatMap(collision(new Set(repo.pages.map(({ ref }) => nodeKey(ref))))),
  ...repo.pages.flatMap(reserved),
  ...repo.pages.flatMap((page) => reservedRoot(page, page.path)),
  ...repo.folders.flatMap((folder) => reservedRoot(folder, nodeDir(folder.ref)))
]
