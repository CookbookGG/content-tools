import { readdir } from 'node:fs/promises'
import { join } from 'node:path'

export const listContentCookbooks = async (contentPath: string): Promise<string[]> => {
  const entries = await readdir(join(contentPath, 'cookbooks'), { withFileTypes: true })
  return entries.filter((entry) => entry.isDirectory()).map(({ name }) => name).sort()
}
