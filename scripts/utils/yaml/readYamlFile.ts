import { readFile } from 'node:fs/promises'
import { parse } from 'yaml'

export const readYamlFile = async <T>(path: string): Promise<T | undefined> =>
  readFile(path, 'utf8').then((text) => parse(text) as T, () => undefined)
