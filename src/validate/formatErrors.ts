import type { ContentError } from '../model.js'
import { groupBy } from '../utils/arrays/index.js'

const formatLine = ({ rule, message }: ContentError): string => `  [${rule}] ${message}`

const formatGroup = ([path, errors]: [string, ContentError[]]): string =>
  [path, ...errors.map(formatLine)].join('\n')

const formatSummary = (count: number): string => `${count} content error${count === 1 ? '' : 's'}`

export const formatErrors = (errors: ContentError[]): string =>
  [...Object.entries(groupBy(errors, ({ path }) => path)).map(formatGroup), formatSummary(errors.length)].join('\n\n')
