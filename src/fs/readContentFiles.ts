import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { RawFile } from '../model.js'

const redirectsPath = 'redirects.yaml'

const authorsPath = 'authors.yaml'

const isContentPath = (rel: string): boolean => rel.endsWith('.md') || rel.endsWith('.yaml')

const isMarkdownPath = (rel: string): boolean => rel.endsWith('.md')

const listRelativeFiles = async (root: string, rel: string): Promise<string[]> => {
  const entries = await readdir(join(root, rel), { withFileTypes: true }).catch(() => [])
  const nested = await Promise.all(
    entries.map((entry) => {
      const next = `${rel}/${entry.name}`
      return entry.isDirectory() ? listRelativeFiles(root, next) : [next]
    })
  )
  return nested.flat()
}

const readRawFile = async (root: string, path: string): Promise<RawFile> => ({
  path,
  text: await readFile(join(root, path), 'utf8')
})

const readOptionalFile = (root: string, path: string): Promise<RawFile[]> =>
  readRawFile(root, path).then((file) => [file], () => [])

const byPath = (a: RawFile, b: RawFile): number => a.path.localeCompare(b.path)

export const readContentFiles = async (root: string): Promise<RawFile[]> => {
  const cookbookPaths = (await listRelativeFiles(root, 'cookbooks')).filter(isContentPath)
  const cookbookFiles = await Promise.all(cookbookPaths.map((path) => readRawFile(root, path)))
  const postPaths = (await listRelativeFiles(root, 'posts')).filter(isMarkdownPath)
  const postFiles = await Promise.all(postPaths.map((path) => readRawFile(root, path)))
  const redirectsFiles = await readOptionalFile(root, redirectsPath)
  const authorsFiles = await readOptionalFile(root, authorsPath)
  return [...cookbookFiles, ...postFiles, ...redirectsFiles, ...authorsFiles].sort(byPath)
}
