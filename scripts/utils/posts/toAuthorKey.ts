import { slugify } from './slugify.js'

const FALLBACK_KEY = 'user'

const freeKey = (base: string, taken: ReadonlySet<string>, suffix = 1): string => {
  const candidate = suffix === 1 ? base : `${base}-${suffix}`
  return taken.has(candidate) ? freeKey(base, taken, suffix + 1) : candidate
}

export const toAuthorKey = (username: string, taken: ReadonlySet<string>): string =>
  freeKey(slugify(username) || FALLBACK_KEY, taken)
