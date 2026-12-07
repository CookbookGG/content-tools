import type { ContentError, ParsedSection } from '../../model.js'
import { duplicatesBy } from '../../utils/arrays/index.js'
import { isRecord } from '../../utils/guards/isRecord.js'
import type { Rule } from '../types.js'

type OrderedSection = { section: ParsedSection; order: number }

const withOrder = (section: ParsedSection): OrderedSection[] =>
  isRecord(section.meta?.value) && Number.isInteger(section.meta.value.order)
    ? [{ section, order: section.meta.value.order as number }]
    : []

const orderKey = ({ section, order }: OrderedSection): string =>
  `${section.ref.cookbook}/${section.ref.guide}/${order}`

const toError = (group: OrderedSection[]): ContentError => ({
  path: group[0].section.meta?.path ?? group[0].section.path,
  rule: 'duplicate-order',
  message: `order ${group[0].order} is shared by ${group.map(({ section }) => section.ref.section).join(', ')}`
})

export const duplicateOrderRule: Rule = (repo) =>
  duplicatesBy(repo.sections.flatMap(withOrder), orderKey).map(toError)
