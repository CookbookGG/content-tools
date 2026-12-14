import type { ContentError } from '../../model.js'
import { duplicatesBy } from '../../utils/arrays/index.js'
import type { Rule } from '../types.js'
import { validResources, type CheckedResources } from '../utils/validResources.js'

const urlKey = ({ url }: { url: string }): string => url.toLowerCase().replace(/\/+$/, '')

const duplicateMessage = (group: readonly { title: string; url: string }[]): string =>
  `url "${group[0].url}" is used by ${group.map(({ title }) => `"${title}"`).join(', ')}`

const urlErrors = ({ path, meta }: CheckedResources): ContentError[] =>
  duplicatesBy(meta.resources, urlKey).map((group) => ({
    path,
    rule: 'resource-url',
    message: duplicateMessage(group)
  }))

export const resourceUrlsRule: Rule = (repo, v) => validResources(repo, v).flatMap(urlErrors)
