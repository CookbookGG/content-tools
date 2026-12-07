import { parse } from 'yaml'
import type { ContentError } from '../model.js'

const toYamlError = (path: string, error: unknown): ContentError => ({
  path,
  rule: 'yaml-syntax',
  message: error instanceof Error ? error.message.split('\n')[0] : String(error)
})

export const parseYaml = (
  text: string,
  path: string
): { value: unknown } | { error: ContentError } => {
  try {
    return { value: parse(text) as unknown }
  } catch (error) {
    return { error: toYamlError(path, error) }
  }
}
