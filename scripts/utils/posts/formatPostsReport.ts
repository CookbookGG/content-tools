import { countBy } from '../collections/index.js'
import { authorName } from './toAuthorEntry.js'
import { reportSection } from './reportSection.js'
import { formatTagMerge, tagCounts, tagMerges } from './tagReport.js'
import type { BuiltPost, LegacyPost, PostsReportInput } from './types.js'

const sum = (numbers: readonly number[]): number => numbers.reduce((total, value) => total + value, 0)

const formatCountLines = (counts: Record<string, number>): string[] =>
  Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .map(([key, count]) => `${key} ${count}`)

const inContent = (cookbooks: readonly string[]) => ({ cookbook }: LegacyPost): boolean =>
  cookbooks.includes(cookbook)

const authorLines = (kept: readonly BuiltPost[], { authorBook }: PostsReportInput): string[] =>
  formatCountLines(countBy(kept, ({ authorKey }) => authorKey)).map((line) => {
    const key = line.split(' ')[0]
    return `${line} (${authorBook.entries[key].name})`
  })

const unconvertibleLines = (built: readonly BuiltPost[]): string[] =>
  built.flatMap(({ file, migration }) =>
    migration.unconvertible.map(({ line, text, reason }) => `${file.path}:${line} ${text} (${reason})`)
  )

const droppedTagLines = (built: readonly BuiltPost[]): string[] =>
  built.flatMap(({ file, droppedTags }) => droppedTags.map((tag) => `${file.path} ${JSON.stringify(tag)}`))

const truncatedLines = (built: readonly BuiltPost[]): string[] =>
  built.filter(({ truncatedTags }) => truncatedTags > 0).map(({ file, truncatedTags }) => `${file.path} -${truncatedTags}`)

export const formatPostsReport = (input: PostsReportInput, apply: boolean): string => {
  const { rawPosts, contentCookbooks, built, empty, duplicates, kept, authorBook } = input
  const imported = rawPosts.filter(inContent(contentCookbooks))
  const missing = rawPosts.filter((post) => !contentCookbooks.includes(post.cookbook))
  const tags = tagCounts(kept)
  return [
    `raw posts: ${rawPosts.length}`,
    `raw authors: ${Object.keys(authorBook.entries).length}`,
    `posts in content cookbooks: ${imported.length}`,
    `posts to write: ${kept.length}${apply ? '' : ' (dry run, pass --apply)'}`,
    `authors to write: ${new Set(kept.map(({ authorKey }) => authorKey)).size}`,
    `tags: ${tags.before} before, ${tags.after} after normalization`,
    `converted directive lines: ${sum(built.map(({ migration }) => migration.converted.length))}`,
    `removed tweet lines: ${sum(built.map(({ migration }) => migration.tweetsRemoved))}`,
    ...reportSection('posts per cookbook', formatCountLines(countBy(kept, ({ post }) => post.cookbook))),
    ...reportSection('authors', authorLines(kept, input)),
    ...reportSection('tag merges', tagMerges(kept).map(formatTagMerge)),
    ...reportSection('tags dropped as empty', droppedTagLines(kept)),
    ...reportSection('posts with tags over the limit', truncatedLines(kept)),
    ...reportSection('unconvertible directive lines', unconvertibleLines(built)),
    ...reportSection('empty bodies (skipped)', empty.map(({ file }) => file.path)),
    ...reportSection('dropped duplicates', duplicates.map(({ path, of }) => `${path} same as ${of}`)),
    ...reportSection('api cookbooks missing from content', formatCountLines(countBy(missing, ({ cookbook }) => cookbook)))
  ].join('\n')
}
