import type { ContentError, ParsedYaml } from '../model.js'
import type { ClassifiedFile } from './classifyAll.js'
import { parseYaml } from './parseYaml.js'

export type YamlParseOutcome = { parsed: Map<string, ParsedYaml>; errors: ContentError[] }

const isYamlFile = ({ file }: ClassifiedFile): boolean => file.path.endsWith('.yaml')

export const parseYamlFiles = (classified: readonly ClassifiedFile[]): YamlParseOutcome => {
  const results = classified
    .filter(isYamlFile)
    .map(({ file }) => ({ path: file.path, result: parseYaml(file.text, file.path) }))
  return {
    parsed: new Map(
      results.flatMap(({ path, result }) =>
        'value' in result ? [[path, { path, value: result.value }] as const] : []
      )
    ),
    errors: results.flatMap(({ result }) => ('error' in result ? [result.error] : []))
  }
}
