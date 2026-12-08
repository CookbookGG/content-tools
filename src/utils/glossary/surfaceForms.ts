import type { GlossaryEntry } from '../../types.js'
import { unique } from '../arrays/index.js'
import { pluralsOf } from './pluralsOf.js'

const baseForms = ({ term, aliases = [] }: GlossaryEntry): string[] => [term, ...aliases]

export const surfaceForms = (entry: GlossaryEntry): string[] =>
  unique(baseForms(entry).flatMap((form) => [form, ...pluralsOf(form)]))
