import { readdir } from 'node:fs/promises'
import { join, relative } from 'node:path'

const walk = async (dir: string): Promise<string[]> => {
  const entries = await readdir(dir, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]))
  )
  return nested.flat()
}

export const listHtmlFiles = async (root: string): Promise<string[]> =>
  (await walk(root)).filter((path) => path.endsWith('.html')).map((path) => relative(root, path)).sort()
