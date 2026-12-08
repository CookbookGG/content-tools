import type { ContentError, ParsedPost, ParsedYaml } from '../model.js'
import { splitFrontmatter } from '../utils/markdown/index.js'
import type { ClassifiedFile } from './classifyAll.js'
import { parseYaml } from './parseYaml.js'

export type PostParseOutcome = { posts: ParsedPost[]; errors: ContentError[] }

type MetaOutcome = { meta?: ParsedYaml; errors: ContentError[] }

const missingFrontmatter = (path: string): ContentError => ({
  path,
  rule: 'post-frontmatter',
  message: 'missing frontmatter; expected a leading --- block with date and author'
})

const parseMeta = (path: string, frontmatter: string | null): MetaOutcome => {
  if (frontmatter === null) return { errors: [missingFrontmatter(path)] }
  const result = parseYaml(frontmatter, path)
  return 'error' in result
    ? { errors: [result.error] }
    : { meta: { path, value: result.value }, errors: [] }
}

const toOutcome = ({ file, kind }: ClassifiedFile): PostParseOutcome[] => {
  if (kind.kind !== 'post-md') return []
  const { frontmatter, body } = splitFrontmatter(file.text)
  const { meta, errors } = parseMeta(file.path, frontmatter)
  return [{ posts: [{ cookbook: kind.cookbook, slug: kind.slug, day: kind.day, path: file.path, body, meta }], errors }]
}

export const parsePosts = (classified: readonly ClassifiedFile[]): PostParseOutcome => {
  const outcomes = classified.flatMap(toOutcome)
  return {
    posts: outcomes.flatMap(({ posts }) => posts),
    errors: outcomes.flatMap(({ errors }) => errors)
  }
}
