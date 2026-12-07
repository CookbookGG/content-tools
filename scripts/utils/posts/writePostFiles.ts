import { mkdir, rm, stat, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { writeYamlFile } from '../yaml/writeYamlFile.js'
import type { AuthorEntry, PostFile } from './types.js'

const exists = (path: string): Promise<boolean> => stat(path).then(() => true, () => false)

const refuseExisting = async (contentPath: string, force: boolean): Promise<void> => {
  const present = (await exists(join(contentPath, 'posts'))) || (await exists(join(contentPath, 'authors.yaml')))
  if (present && !force) throw new Error('posts/ or authors.yaml already exists; pass --force to replace them')
}

const clearExisting = async (contentPath: string): Promise<void> => {
  await rm(join(contentPath, 'posts'), { recursive: true, force: true })
  await rm(join(contentPath, 'authors.yaml'), { force: true })
}

const writePostFile = async (contentPath: string, { path, text }: PostFile): Promise<void> => {
  await mkdir(dirname(join(contentPath, path)), { recursive: true })
  await writeFile(join(contentPath, path), text)
}

export const writePostFiles = async (
  contentPath: string,
  files: readonly PostFile[],
  authors: Record<string, AuthorEntry>,
  force: boolean
): Promise<void> => {
  await refuseExisting(contentPath, force)
  await clearExisting(contentPath)
  await Promise.all(files.map((file) => writePostFile(contentPath, file)))
  await writeYamlFile(join(contentPath, 'authors.yaml'), authors)
}
