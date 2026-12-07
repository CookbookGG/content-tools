import { slugify } from './slugify.js'

export const normalizeTag = (name: string): string => slugify(name)
