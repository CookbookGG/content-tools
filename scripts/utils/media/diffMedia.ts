import type { MediaByPage, PageMedia } from '../html/index.js'

export type Kind = 'video' | 'image' | 'youtube'

export type PageDiff = {
  page: string
  countDelta: Record<Kind, number>
  added: string[]
  lost: string[]
}

const KINDS: Kind[] = ['video', 'image', 'youtube']

const EMPTY: PageMedia = { video: [], image: [], youtube: [], figures: 0 }

const missing = (from: readonly string[], within: readonly string[]): string[] => {
  const present = new Set(within)
  return [...new Set(from)].filter((url) => !present.has(url))
}

const labelled = (kind: Kind, urls: readonly string[]): string[] => urls.map((url) => `${kind} ${url}`)

const diffPage = (normalize: (url: string) => string) => (page: string, before: PageMedia, after: PageMedia): PageDiff => {
  const normalizedBefore = (kind: Kind): string[] => (kind === 'youtube' ? before[kind] : before[kind].map(normalize))
  const normalizedAfter = (kind: Kind): string[] => (kind === 'youtube' ? after[kind] : after[kind].map(normalize))
  return {
    page,
    countDelta: {
      video: after.video.length - before.video.length,
      image: after.image.length - before.image.length,
      youtube: after.youtube.length - before.youtube.length
    },
    added: KINDS.flatMap((kind) => labelled(kind, missing(normalizedAfter(kind), normalizedBefore(kind)))),
    lost: KINDS.flatMap((kind) => labelled(kind, missing(normalizedBefore(kind), normalizedAfter(kind))))
  }
}

const isChanged = ({ countDelta, added, lost }: PageDiff): boolean =>
  added.length > 0 || lost.length > 0 || KINDS.some((kind) => countDelta[kind] !== 0)

export const diffMedia = (
  before: MediaByPage,
  after: MediaByPage,
  normalize: (url: string) => string
): PageDiff[] =>
  [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .sort()
    .map((page) => diffPage(normalize)(page, before[page] ?? EMPTY, after[page] ?? EMPTY))
    .filter(isChanged)
