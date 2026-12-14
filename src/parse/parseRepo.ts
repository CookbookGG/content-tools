import type { ParsedCookbook, ParsedGlossary, ParsedRepo, ParsedResources, RawFile } from '../model.js'
import { unique } from '../utils/arrays/index.js'
import { cookbookOfPath } from '../utils/paths/index.js'
import { classifyAll, type ClassifiedFile } from './classifyAll.js'
import { collectParseErrors } from './collectParseErrors.js'
import { pairNodesWithMeta } from './pairNodesWithMeta.js'
import { parsePages } from './parsePages.js'
import { parsePosts } from './parsePosts.js'
import { parseYamlFiles } from './parseYamlFiles.js'

const cookbookEntries = (
  classified: readonly ClassifiedFile[],
  parsed: ReturnType<typeof parseYamlFiles>['parsed']
): ParsedCookbook[] =>
  classified.flatMap(({ file, kind }) => {
    const yaml = parsed.get(file.path)
    return kind.kind === 'cookbook-yaml' && yaml ? [{ ...yaml, slug: kind.cookbook }] : []
  })

const glossaryEntries = (
  classified: readonly ClassifiedFile[],
  parsed: ReturnType<typeof parseYamlFiles>['parsed']
): ParsedGlossary[] =>
  classified.flatMap(({ file, kind }) => {
    const yaml = parsed.get(file.path)
    return kind.kind === 'glossary-yaml' && yaml ? [{ ...yaml, cookbook: kind.cookbook }] : []
  })

const resourcesEntries = (
  classified: readonly ClassifiedFile[],
  parsed: ReturnType<typeof parseYamlFiles>['parsed']
): ParsedResources[] =>
  classified.flatMap(({ file, kind }) => {
    const yaml = parsed.get(file.path)
    return kind.kind === 'resources-yaml' && yaml ? [{ ...yaml, cookbook: kind.cookbook }] : []
  })

export const parseRepo = (files: RawFile[]): ParsedRepo => {
  const classified = classifyAll(files)
  const { parsed, errors: yamlErrors } = parseYamlFiles(classified)
  const { folders, orphanYamls, legacyItemYamls } = pairNodesWithMeta(classified, parsed)
  const { pages, errors: pageErrors } = parsePages(classified)
  const { posts, errors: postErrors } = parsePosts(classified)
  return {
    cookbookSlugs: unique(files.flatMap(({ path }) => cookbookOfPath(path) ?? [])),
    yamlPaths: files.map(({ path }) => path).filter((path) => path.endsWith('.yaml')),
    cookbooks: cookbookEntries(classified, parsed),
    glossaries: glossaryEntries(classified, parsed),
    resources: resourcesEntries(classified, parsed),
    folders,
    pages,
    posts,
    authors: parsed.get('authors.yaml'),
    orphanYamls,
    legacyItemYamls,
    redirects: parsed.get('redirects.yaml'),
    errors: collectParseErrors(classified, [...yamlErrors, ...pageErrors, ...postErrors])
  }
}
