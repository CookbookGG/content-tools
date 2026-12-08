import type { GlossaryEntry } from '../../types.js'
import { cleanSlug } from '../strings/index.js'

export const termSlug = ({ slug, term }: GlossaryEntry): string => slug ?? cleanSlug(term, {})
