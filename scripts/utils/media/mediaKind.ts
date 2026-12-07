import type { MediaKind } from './types.js'

const IMAGE_EXTENSION = /\.(gif|png|jpe?g|webp|avif|svg)$/i
const VIDEO_EXTENSION = /\.(mp4|webm|mov)$/i
const YOUTUBE_HOST = /^(www\.|m\.)?(youtube\.com|youtu\.be)$/i

const parseUrl = (url: string): URL | null => (URL.canParse(url) ? new URL(url) : null)

export const hostOf = (url: string): string => parseUrl(url)?.hostname.toLowerCase() ?? 'invalid'

export const mediaKindOf = (url: string): MediaKind => {
  const parsed = parseUrl(url)
  if (!parsed) return 'link'
  if (YOUTUBE_HOST.test(parsed.hostname)) return 'youtube'
  if (IMAGE_EXTENSION.test(parsed.pathname)) return 'image'
  if (VIDEO_EXTENSION.test(parsed.pathname)) return 'video'
  return 'link'
}
