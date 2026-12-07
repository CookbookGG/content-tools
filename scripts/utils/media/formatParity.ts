import type { MediaByPage } from '../html/index.js'
import type { Kind, PageDiff } from './diffMedia.js'

const KINDS: Kind[] = ['video', 'image', 'youtube']

const total = (media: MediaByPage, kind: Kind): number =>
  Object.values(media).reduce((sum, page) => sum + page[kind].length, 0)

const figures = (media: MediaByPage): number =>
  Object.values(media).reduce((sum, page) => sum + page.figures, 0)

const signed = (value: number): string => (value > 0 ? `+${value}` : String(value))

const formatTotals = (before: MediaByPage, after: MediaByPage): string[] => [
  ...KINDS.map((kind) => `${kind}: ${total(before, kind)} -> ${total(after, kind)}`),
  `figures: ${figures(before)} -> ${figures(after)}`
]

const formatDiff = ({ page, countDelta, added, lost }: PageDiff): string[] => [
  `${page} ${KINDS.map((kind) => `${kind} ${signed(countDelta[kind])}`).join(' ')}`,
  ...lost.map((url) => `  - ${url}`),
  ...added.map((url) => `  + ${url}`)
]

export const formatParity = (before: MediaByPage, after: MediaByPage, diffs: readonly PageDiff[]): string =>
  [...formatTotals(before, after), `pages with differences: ${diffs.length}`, ...diffs.flatMap(formatDiff)].join('\n')
