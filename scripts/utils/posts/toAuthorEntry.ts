import type { ApiUser } from '../api/types.js'
import type { AuthorEntry, AuthorLinks } from './types.js'

const NAME_MAX = 40
const LINK_KINDS = ['twitch', 'twitter', 'youtube', 'website']

const isHttps = (value: string): boolean => {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}

const toLinks = (socialLinks: Record<string, string> = {}): AuthorLinks =>
  Object.fromEntries(
    Object.entries(socialLinks).filter(([kind, href]) => LINK_KINDS.includes(kind) && isHttps(href))
  )

const withLinks = (links: AuthorLinks): Pick<AuthorEntry, 'links'> =>
  Object.keys(links).length === 0 ? {} : { links }

export const authorName = (user: ApiUser): string =>
  (user.discordUsername ?? '').trim().slice(0, NAME_MAX) || 'unknown'

export const toAuthorEntry = (user: ApiUser): AuthorEntry => ({
  name: authorName(user),
  ...withLinks(toLinks(user.socialLinks))
})
