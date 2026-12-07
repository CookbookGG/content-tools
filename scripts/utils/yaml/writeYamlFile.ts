import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { stringifyYaml } from './stringifyYaml.js'

export const writeYamlFile = async (path: string, data: unknown): Promise<void> => {
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, stringifyYaml(data))
}
