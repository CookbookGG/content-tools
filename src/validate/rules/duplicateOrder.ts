import type { ContentError, NodeRef, ParsedFolder, ParsedPage } from '../../model.js'
import { duplicatesBy } from '../../utils/arrays/index.js'
import { isRecord } from '../../utils/guards/isRecord.js'
import { nodeName, parentKey } from '../../utils/paths/index.js'
import type { Rule } from '../types.js'

type OrderedNode = { ref: NodeRef; path: string; order: number }

const withOrder = ({ ref, path, meta }: ParsedPage | ParsedFolder): OrderedNode[] =>
  isRecord(meta?.value) && Number.isInteger(meta.value.order)
    ? [{ ref, path: meta.path ?? path, order: meta.value.order as number }]
    : []

const orderKey = ({ ref, order }: OrderedNode): string => `${parentKey(ref)}/${order}`

const toError = (group: OrderedNode[]): ContentError => ({
  path: group[0].path,
  rule: 'duplicate-order',
  message: `order ${group[0].order} is shared by ${group.map(({ ref }) => nodeName(ref)).join(', ')}`
})

export const duplicateOrderRule: Rule = (repo) =>
  duplicatesBy([...repo.folders, ...repo.pages].flatMap(withOrder), orderKey).map(toError)
