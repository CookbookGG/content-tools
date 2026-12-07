const TEMPLATE_LINES = new Set([
  'place both on their own lines with a full line of space on top and bottom',
  '## gif template',
  '## multiple gif template',
  '## video template',
  '## tweet template',
  'gif:gifUrl',
  'gif:gifUrl,gifUrl2',
  'vid:youtube/clipUrl',
  'tweet:link/tweet_id'
])

const isTemplateLine = (line: string): boolean => TEMPLATE_LINES.has(line.trim())

const isBlank = (line: string): boolean => line.trim() === ''

const trimBlankEdges = (lines: readonly string[]): string[] => {
  const first = lines.findIndex((line) => !isBlank(line))
  const last = lines.map(isBlank).lastIndexOf(false)
  return first === -1 ? [] : lines.slice(first, last + 1)
}

const toText = (lines: readonly string[]): string => (lines.length === 0 ? '' : `${lines.join('\n')}\n`)

export const stripDirectiveTemplates = (md: string): { text: string; removed: number } => {
  const lines = md.split('\n')
  const kept = lines.filter((line) => !isTemplateLine(line))
  const removed = lines.length - kept.length
  return removed === 0 ? { text: md, removed } : { text: toText(trimBlankEdges(kept)), removed }
}
