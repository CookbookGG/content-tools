import type { ContentError } from '../model.js'
import type { ClassifiedFile } from './classifyAll.js'

const unknownLocation = ({ file }: ClassifiedFile): ContentError[] =>
  [{ path: file.path, rule: 'file-location', message: 'unexpected file location; expected cookbooks/<cookbook>/<folders...>/<page>.md or .yaml' }]

export const collectParseErrors = (
  classified: readonly ClassifiedFile[],
  yamlErrors: readonly ContentError[]
): ContentError[] => [
  ...yamlErrors,
  ...classified.filter(({ kind }) => kind.kind === 'unknown').flatMap(unknownLocation)
]
