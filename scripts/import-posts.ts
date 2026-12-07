import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { fetchCookbookIds } from './utils/api/fetchCookbookIds.js'
import { fetchPosts } from './utils/api/fetchPosts.js'
import type { ApiCookbookRef } from './utils/api/types.js'
import { listContentCookbooks } from './utils/content/listContentCookbooks.js'
import {
  buildAuthors,
  buildPostFiles,
  dropDuplicates,
  formatPostsReport,
  splitEmpty,
  toLegacyPosts
} from './utils/posts/index.js'
import type { AuthorBook, BuiltPost, LegacyPost } from './utils/posts/index.js'
import { writePostFiles } from './utils/posts/writePostFiles.js'

const DEFAULT_API = 'https://api.cookbook.gg'

type Options = { contentPath: string; api: string; apply: boolean; force: boolean }

const readOptions = (argv: readonly string[]): Options => {
  const { values, positionals } = parseArgs({
    args: [...argv],
    allowPositionals: true,
    options: {
      apply: { type: 'boolean', default: false },
      force: { type: 'boolean', default: false },
      api: { type: 'string', default: DEFAULT_API }
    }
  })
  if (positionals[0] === undefined) throw new Error('usage: import-posts <contentPath> [--apply] [--force] [--api <url>]')
  return { contentPath: resolve(positionals[0]), api: values.api, apply: values.apply, force: values.force }
}

const fetchAllPosts = async (api: string, refs: readonly ApiCookbookRef[]): Promise<LegacyPost[]> =>
  toLegacyPosts(await Promise.all(refs.map(async (ref) => ({ ref, posts: await fetchPosts(api, ref.id) }))))

const usedAuthors = (kept: readonly BuiltPost[], book: AuthorBook): AuthorBook['entries'] =>
  Object.fromEntries(
    [...new Set(kept.map(({ authorKey }) => authorKey))].sort().map((key) => [key, book.entries[key]])
  )

const main = async (argv: readonly string[]): Promise<void> => {
  const { contentPath, api, apply, force } = readOptions(argv)
  const refs = await fetchCookbookIds(api)
  const contentCookbooks = await listContentCookbooks(contentPath)
  const rawPosts = await fetchAllPosts(api, refs)
  const authorBook = buildAuthors(rawPosts)
  const imported = rawPosts.filter(({ cookbook }) => contentCookbooks.includes(cookbook))
  const built = buildPostFiles(imported, authorBook)
  const { empty, filled } = splitEmpty(built)
  const { kept, duplicates } = dropDuplicates(filled)
  console.log(formatPostsReport({ rawPosts, contentCookbooks, authorBook, built, empty, duplicates, kept }, apply))
  if (apply) {
    await writePostFiles(contentPath, kept.map(({ file }) => file), usedAuthors(kept, authorBook), force)
  }
}

await main(process.argv.slice(2))
