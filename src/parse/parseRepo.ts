import type { GuideRef, ParsedCookbook, ParsedRepo, RawFile } from '../model.js'
import { unique, uniqueBy } from '../utils/arrays/index.js'
import { cookbookOfPath } from '../utils/paths/index.js'
import { classifyAll, type ClassifiedFile } from './classifyAll.js'
import { collectParseErrors } from './collectParseErrors.js'
import { pairSectionsWithMeta } from './pairSectionsWithMeta.js'
import { parseYamlFiles } from './parseYamlFiles.js'

const guideRefOf = ({ kind }: ClassifiedFile): GuideRef[] =>
  kind.kind === 'section-md' || kind.kind === 'section-yaml'
    ? [{ cookbook: kind.ref.cookbook, guide: kind.ref.guide }]
    : []

const cookbookEntries = (
  classified: readonly ClassifiedFile[],
  parsed: ReturnType<typeof parseYamlFiles>['parsed']
): ParsedCookbook[] =>
  classified.flatMap(({ file, kind }) => {
    const yaml = parsed.get(file.path)
    return kind.kind === 'cookbook-yaml' && yaml ? [{ ...yaml, slug: kind.cookbook }] : []
  })

export const parseRepo = (files: RawFile[]): ParsedRepo => {
  const classified = classifyAll(files)
  const { parsed, errors: yamlErrors } = parseYamlFiles(classified)
  const { sections, orphanYamls } = pairSectionsWithMeta(classified, parsed)
  return {
    cookbookSlugs: unique(files.flatMap(({ path }) => cookbookOfPath(path) ?? [])),
    yamlPaths: files.map(({ path }) => path).filter((path) => path.endsWith('.yaml')),
    cookbooks: cookbookEntries(classified, parsed),
    guides: uniqueBy(classified.flatMap(guideRefOf), ({ cookbook, guide }) => `${cookbook}/${guide}`),
    sections,
    orphanYamls,
    redirects: parsed.get('redirects.yaml'),
    errors: collectParseErrors(classified, yamlErrors)
  }
}
