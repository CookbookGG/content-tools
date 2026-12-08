import type { LegacyItemYaml, NodeRef, OrphanYaml, ParsedFolder, ParsedYaml } from '../model.js'
import { uniqueBy } from '../utils/arrays/index.js'
import { ancestorRefs, nodeDir, nodeKey } from '../utils/paths/index.js'
import type { ClassifiedFile } from './classifyAll.js'

type Ownership = { pageKeys: ReadonlySet<string>; folderKeys: ReadonlySet<string> }

const pageRefs = (classified: readonly ClassifiedFile[]): NodeRef[] =>
  classified.flatMap(({ kind }) => (kind.kind === 'page-md' ? [kind.ref] : []))

const folderRefsOf = (pages: readonly NodeRef[]): NodeRef[] =>
  uniqueBy(pages.flatMap(ancestorRefs), nodeKey)

const toFolder = (parsed: Map<string, ParsedYaml>, ref: NodeRef): ParsedFolder => ({
  ref,
  path: nodeDir(ref),
  meta: parsed.get(`${nodeDir(ref)}.yaml`)
})

const isLegacy = ({ pageKeys, folderKeys }: Ownership, ref: NodeRef): boolean =>
  pageKeys.has(nodeKey(ref)) && !folderKeys.has(nodeKey(ref))

const isOrphan = ({ pageKeys, folderKeys }: Ownership, ref: NodeRef): boolean =>
  !pageKeys.has(nodeKey(ref)) && !folderKeys.has(nodeKey(ref))

const toLegacy = (ownership: Ownership, { file, kind }: ClassifiedFile): LegacyItemYaml[] =>
  kind.kind === 'meta-yaml' && isLegacy(ownership, kind.ref) ? [{ path: file.path, ref: kind.ref }] : []

const toOrphan = (ownership: Ownership, { file, kind }: ClassifiedFile): OrphanYaml[] =>
  kind.kind === 'meta-yaml' && isOrphan(ownership, kind.ref) ? [{ path: file.path, ref: kind.ref }] : []

export const pairNodesWithMeta = (
  classified: readonly ClassifiedFile[],
  parsed: Map<string, ParsedYaml>
): { folders: ParsedFolder[]; orphanYamls: OrphanYaml[]; legacyItemYamls: LegacyItemYaml[] } => {
  const pages = pageRefs(classified)
  const folders = folderRefsOf(pages)
  const ownership = { pageKeys: new Set(pages.map(nodeKey)), folderKeys: new Set(folders.map(nodeKey)) }
  return {
    folders: folders.map((ref) => toFolder(parsed, ref)),
    orphanYamls: classified.flatMap((entry) => toOrphan(ownership, entry)),
    legacyItemYamls: classified.flatMap((entry) => toLegacy(ownership, entry))
  }
}
