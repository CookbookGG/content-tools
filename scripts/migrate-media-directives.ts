import { writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { readContentFiles } from '../src/fs/readContentFiles.js'
import { formatReport, migrateMarkdown, type FileMigration } from './utils/media/index.js'

const isMarkdown = ({ path }: { path: string }): boolean => path.endsWith('.md')

const migrateFile = ({ path, text }: { path: string; text: string }): FileMigration => ({
  path,
  original: text,
  result: migrateMarkdown(text)
})

const writeChanged = async (root: string, files: readonly FileMigration[]): Promise<void> => {
  await Promise.all(
    files
      .filter(({ original, result }) => original !== result.text)
      .map(({ path, result }) => writeFile(join(root, path), result.text))
  )
}

const main = async (contentPath: string | undefined, flags: string[]): Promise<void> => {
  if (contentPath === undefined) throw new Error('usage: migrate-media <contentPath> [--apply]')
  const root = resolve(contentPath)
  const apply = flags.includes('--apply')
  const files = (await readContentFiles(root)).filter(isMarkdown).map(migrateFile)
  console.log(formatReport(files, apply))
  if (apply) await writeChanged(root, files)
}

const [contentPath, ...flags] = process.argv.slice(2)

await main(contentPath, flags)
