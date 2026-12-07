import { execFile } from 'node:child_process'
import { mkdir, readdir, rmdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { promisify } from 'node:util'
import type { Rename } from '../slugs/types.js'

const run = promisify(execFile)

const pruneEmptyDir = async (dir: string): Promise<void> => {
  const remaining = await readdir(dir).catch(() => null)
  if (remaining !== null && remaining.length === 0) await rmdir(dir)
}

export const gitMv = async (root: string, { from, to }: Rename): Promise<void> => {
  await mkdir(dirname(join(root, to)), { recursive: true })
  await run('git', ['-C', root, 'mv', from, to])
  await pruneEmptyDir(dirname(join(root, from)))
}
