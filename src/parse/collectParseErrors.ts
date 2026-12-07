import type { ContentError } from '../model.js'
import { isPostsPath } from '../utils/paths/index.js'
import type { ClassifiedFile } from './classifyAll.js'

const unknownLocation = ({ file }: ClassifiedFile): ContentError[] =>
  [{ path: file.path, rule: 'file-location', message: 'unexpected file location; expected cookbooks/<cookbook>/<folders...>/<page>.md or .yaml' }]

const badPostLocation = ({ file }: ClassifiedFile): ContentError[] =>
  [{ path: file.path, rule: 'post-location', message: 'unexpected post location; expected posts/<cookbook>/<yyyy-mm-dd>-<slug>.md' }]

const locationErrors = (entry: ClassifiedFile): ContentError[] =>
  isPostsPath(entry.file.path) ? badPostLocation(entry) : unknownLocation(entry)

export const collectParseErrors = (
  classified: readonly ClassifiedFile[],
  yamlErrors: readonly ContentError[]
): ContentError[] => [
  ...yamlErrors,
  ...classified.filter(({ kind }) => kind.kind === 'unknown').flatMap(locationErrors)
]
