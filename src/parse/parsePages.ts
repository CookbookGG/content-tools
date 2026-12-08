import type { ContentError, ParsedPage, ParsedYaml } from '../model.js'
import { splitFrontmatter } from '../utils/markdown/index.js'
import type { ClassifiedFile } from './classifyAll.js'
import { parseYaml } from './parseYaml.js'

export type PageParseOutcome = { pages: ParsedPage[]; errors: ContentError[] }

type MetaOutcome = { meta?: ParsedYaml; errors: ContentError[] }

const parseMeta = (path: string, frontmatter: string | null): MetaOutcome => {
  if (frontmatter === null || frontmatter.trim() === '') return { errors: [] }
  const result = parseYaml(frontmatter, path)
  return 'error' in result
    ? { errors: [result.error] }
    : { meta: { path, value: result.value }, errors: [] }
}

const toOutcome = ({ file, kind }: ClassifiedFile): PageParseOutcome[] => {
  if (kind.kind !== 'page-md') return []
  const { frontmatter, body } = splitFrontmatter(file.text)
  const { meta, errors } = parseMeta(file.path, frontmatter)
  return [{ pages: [{ ref: kind.ref, path: file.path, body, meta }], errors }]
}

export const parsePages = (classified: readonly ClassifiedFile[]): PageParseOutcome => {
  const outcomes = classified.flatMap(toOutcome)
  return {
    pages: outcomes.flatMap(({ pages }) => pages),
    errors: outcomes.flatMap(({ errors }) => errors)
  }
}
