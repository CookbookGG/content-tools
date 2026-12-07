import { groupBy } from '../../../src/utils/arrays/index.js'
import type { BuiltPost, Duplicate } from './types.js'

const collapseWhitespace = (text: string): string => text.replace(/\s+/g, ' ').trim()

const contentKey = ({ post, migration }: BuiltPost): string =>
  `${post.cookbook}\u0000${collapseWhitespace(migration.text)}`

const firstOfEachGroup = (built: readonly BuiltPost[]): Map<string, BuiltPost> =>
  new Map(Object.entries(groupBy(built, contentKey)).map(([key, group]) => [key, group[0]]))

export const dropDuplicates = (built: readonly BuiltPost[]): { kept: BuiltPost[]; duplicates: Duplicate[] } => {
  const firsts = firstOfEachGroup(built)
  const isFirst = (entry: BuiltPost): boolean => firsts.get(contentKey(entry)) === entry
  return {
    kept: built.filter(isFirst),
    duplicates: built
      .filter((entry) => !isFirst(entry))
      .map((entry) => ({ path: entry.file.path, of: firsts.get(contentKey(entry))!.file.path }))
  }
}
