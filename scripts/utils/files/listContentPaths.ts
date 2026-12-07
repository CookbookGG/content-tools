import { readContentFiles } from '../../../src/fs/readContentFiles.js'

export const listContentPaths = async (root: string): Promise<string[]> =>
  (await readContentFiles(root)).map(({ path }) => path)
