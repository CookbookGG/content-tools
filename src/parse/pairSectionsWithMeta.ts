import type { OrphanYaml, ParsedSection, ParsedYaml } from '../model.js'
import { siblingMetaPath } from '../utils/paths/index.js'
import type { ClassifiedFile } from './classifyAll.js'

const toSection = (parsed: Map<string, ParsedYaml>, { file, kind }: ClassifiedFile): ParsedSection[] =>
  kind.kind === 'section-md'
    ? [{ ref: kind.ref, path: file.path, body: file.text, meta: parsed.get(siblingMetaPath(file.path)) }]
    : []

const toOrphan = (mdPaths: ReadonlySet<string>, { file, kind }: ClassifiedFile): OrphanYaml[] =>
  kind.kind === 'section-yaml' && !mdPaths.has(file.path.replace(/\.yaml$/, '.md'))
    ? [{ path: file.path, ref: kind.ref }]
    : []

export const pairSectionsWithMeta = (
  classified: readonly ClassifiedFile[],
  parsed: Map<string, ParsedYaml>
): { sections: ParsedSection[]; orphanYamls: OrphanYaml[] } => {
  const mdPaths = new Set(classified.filter(({ kind }) => kind.kind === 'section-md').map(({ file }) => file.path))
  return {
    sections: classified.flatMap((entry) => toSection(parsed, entry)),
    orphanYamls: classified.flatMap((entry) => toOrphan(mdPaths, entry))
  }
}
