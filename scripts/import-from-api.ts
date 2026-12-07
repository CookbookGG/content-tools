import { join } from 'node:path'
import type { CookbookMeta, SectionMeta } from '../src/index.js'
import { titleFromSlug } from '../src/utils/strings/index.js'
import { fetchCookbooks } from './utils/api/fetchCookbooks.js'
import type { ApiCookbook, ApiGuide, ApiSection } from './utils/api/types.js'
import { writeYamlFile } from './utils/yaml/writeYamlFile.js'

type YamlFile = { path: string; data: unknown }

const alphabetical = (sections: readonly ApiSection[]): string[] =>
  sections.map(({ name }) => name).sort((a, b) => a.localeCompare(b))

export const toCookbookYaml = (api: ApiCookbook): CookbookMeta => ({
  title: titleFromSlug(api.name),
  ...(api.bannerUrl ? { banner: api.bannerUrl } : {}),
  ...(api.avatarUrl ? { avatar: api.avatarUrl } : {}),
  guides: api.guides.map(({ name }) => ({ slug: name, title: titleFromSlug(name) }))
})

export const needsSectionYaml = (apiSection: ApiSection, index: number, defaults: readonly string[]): boolean =>
  defaults[index] !== apiSection.name

export const toSectionYamls = (api: ApiGuide): Array<{ path: string; data: SectionMeta }> => {
  const defaults = alphabetical(api.sections)
  const reordered = api.sections.some((section, index) => needsSectionYaml(section, index, defaults))
  return reordered
    ? api.sections.map(({ name }, index) => ({
        path: join('cookbooks', api.cookbook, api.name, `${name}.yaml`),
        data: { order: index + 1 }
      }))
    : []
}

const buildYamlFiles = (cookbooks: ApiCookbook[]): YamlFile[] =>
  cookbooks.flatMap((cookbook) => [
    { path: join('cookbooks', cookbook.name, 'cookbook.yaml'), data: toCookbookYaml(cookbook) },
    ...cookbook.guides.flatMap(toSectionYamls)
  ])

const writeYamlFiles = (contentPath: string, files: YamlFile[]): Promise<void[]> =>
  Promise.all(files.map(({ path, data }) => writeYamlFile(join(contentPath, path), data)))

const main = async (contentPath: string | undefined): Promise<void> => {
  if (contentPath === undefined) throw new Error('usage: import-from-api <contentPath>')
  const files = buildYamlFiles(await fetchCookbooks())
  await writeYamlFiles(contentPath, files)
  console.log(`wrote ${files.length} yaml files`)
}

await main(process.argv[2])
