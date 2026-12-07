import type { NodeRef, OrphanYaml, ParsedFolder, ParsedPage, ParsedYaml } from '../model.js'
import { uniqueBy } from '../utils/arrays/index.js'
import { ancestorRefs, nodeDir, nodeKey, siblingMetaPath } from '../utils/paths/index.js'
import type { ClassifiedFile } from './classifyAll.js'

const pageRefs = (classified: readonly ClassifiedFile[]): NodeRef[] =>
  classified.flatMap(({ kind }) => (kind.kind === 'page-md' ? [kind.ref] : []))

const folderRefsOf = (pages: readonly NodeRef[]): NodeRef[] =>
  uniqueBy(pages.flatMap(ancestorRefs), nodeKey)

const toPage = (parsed: Map<string, ParsedYaml>, { file, kind }: ClassifiedFile): ParsedPage[] =>
  kind.kind === 'page-md'
    ? [{ ref: kind.ref, path: file.path, body: file.text, meta: parsed.get(siblingMetaPath(file.path)) }]
    : []

const toFolder = (parsed: Map<string, ParsedYaml>, ref: NodeRef): ParsedFolder => ({
  ref,
  path: nodeDir(ref),
  meta: parsed.get(`${nodeDir(ref)}.yaml`)
})

const toOrphan = (owners: ReadonlySet<string>, { file, kind }: ClassifiedFile): OrphanYaml[] =>
  kind.kind === 'meta-yaml' && !owners.has(nodeKey(kind.ref)) ? [{ path: file.path, ref: kind.ref }] : []

export const pairNodesWithMeta = (
  classified: readonly ClassifiedFile[],
  parsed: Map<string, ParsedYaml>
): { pages: ParsedPage[]; folders: ParsedFolder[]; orphanYamls: OrphanYaml[] } => {
  const pages = pageRefs(classified)
  const folders = folderRefsOf(pages)
  const owners = new Set([...pages, ...folders].map(nodeKey))
  return {
    pages: classified.flatMap((entry) => toPage(parsed, entry)),
    folders: folders.map((ref) => toFolder(parsed, ref)),
    orphanYamls: classified.flatMap((entry) => toOrphan(owners, entry))
  }
}
