export type PageMedia = { video: string[]; image: string[]; youtube: string[]; figures: number }

const PROSE = /<article data-prose[^>]*>([\s\S]*?)<\/article>/
const VIDEO = /<video\b[^>]*>([\s\S]*?)<\/video>/g
const IMAGE = /<img\b[^>]*>/g
const YOUTUBE = /<a\b[^>]*data-media="youtube"[^>]*>/g
const FIGURE = /<figure\b/g

const decode = (value: string): string => value.replaceAll('&#x26;', '&').replaceAll('&amp;', '&')

const attribute = (tag: string, name: string): string | undefined => {
  const value = new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1]
  return value === undefined ? undefined : decode(value)
}

const matches = (html: string, pattern: RegExp): string[] => [...html.matchAll(pattern)].map(([match]) => match)

const videoUrls = (html: string): string[] =>
  [...html.matchAll(VIDEO)].map(([, inner]) => attribute(inner, 'src') ?? '')

const imageUrls = (html: string): string[] =>
  matches(html, IMAGE)
    .filter((tag) => attribute(tag, 'data-media') !== 'poster')
    .map((tag) => attribute(tag, 'src') ?? '')

const youtubeIds = (html: string): string[] =>
  matches(html, YOUTUBE).map((tag) => attribute(tag, 'data-youtube-id') ?? '')

export const extractMedia = (html: string): PageMedia => {
  const prose = PROSE.exec(html)?.[1] ?? ''
  return {
    video: videoUrls(prose),
    image: imageUrls(prose),
    youtube: youtubeIds(prose),
    figures: matches(prose, FIGURE).length
  }
}
