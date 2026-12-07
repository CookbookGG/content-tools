import { join, resolve } from 'node:path'
import type { CookbookMeta, Redirects } from '../src/index.js'
import { gitMv } from './utils/git/gitMv.js'
import { listContentPaths } from './utils/files/listContentPaths.js'
import { planRenames, rewriteGuideSlugs, slugTypos, toRedirects, type Rename } from './utils/slugs/index.js'
import { readYamlFile } from './utils/yaml/readYamlFile.js'
import { writeYamlFile } from './utils/yaml/writeYamlFile.js'

const formatPlan = (renames: Rename[], apply: boolean): string =>
  renames.length === 0
    ? 'nothing to rename'
    : [...renames.map(({ from, to }) => `${from} -> ${to}`), `${renames.length} renames${apply ? '' : ' (dry run, pass --apply)'}`].join('\n')

const cookbooksOf = (renames: Rename[]): string[] => [...new Set(renames.map(({ fromRef }) => fromRef.cookbook))]

const renameFiles = async (root: string, renames: Rename[]): Promise<void> => {
  await renames.reduce((chain, rename) => chain.then(() => gitMv(root, rename)), Promise.resolve())
}

const rewriteCookbookYaml = async (root: string, renames: Rename[], cookbook: string): Promise<void> => {
  const path = join(root, 'cookbooks', cookbook, 'cookbook.yaml')
  const meta = await readYamlFile<CookbookMeta>(path)
  if (meta) await writeYamlFile(path, rewriteGuideSlugs(meta, renames.filter(({ fromRef }) => fromRef.cookbook === cookbook)))
}

const appendRedirects = async (root: string, renames: Rename[]): Promise<void> => {
  const path = join(root, 'redirects.yaml')
  const existing = (await readYamlFile<Redirects>(path)) ?? []
  await writeYamlFile(path, [...existing, ...toRedirects(renames)])
}

const applyPlan = async (root: string, renames: Rename[]): Promise<void> => {
  await renameFiles(root, renames)
  await Promise.all(cookbooksOf(renames).map((cookbook) => rewriteCookbookYaml(root, renames, cookbook)))
  await appendRedirects(root, renames)
}

const main = async (contentPath: string | undefined, flags: string[]): Promise<void> => {
  if (contentPath === undefined) throw new Error('usage: slug-cleanup <contentPath> [--apply]')
  const root = resolve(contentPath)
  const renames = planRenames(await listContentPaths(root), slugTypos)
  const apply = flags.includes('--apply')
  console.log(formatPlan(renames, apply))
  if (apply) await applyPlan(root, renames)
}

const [contentPath, ...flags] = process.argv.slice(2)

await main(contentPath, flags)
