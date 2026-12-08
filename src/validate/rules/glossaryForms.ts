import type { ContentError } from '../../model.js'
import type { GlossaryEntry } from '../../types.js'
import { duplicatesBy, unique } from '../../utils/arrays/index.js'
import { foldForm, surfaceForms } from '../../utils/glossary/index.js'
import type { Rule } from '../types.js'
import { validGlossaries, type CheckedGlossary } from '../utils/validGlossaries.js'

type FoldedForm = { fold: string; term: string }

const entryForms = (entry: GlossaryEntry): FoldedForm[] =>
  unique(surfaceForms(entry).map(foldForm)).map((fold) => ({ fold, term: entry.term }))

const ownDuplicates = ({ term, aliases = [] }: GlossaryEntry): string[] =>
  duplicatesBy([term, ...aliases], foldForm).map((group) => group[group.length - 1])

const ownDuplicateErrors = ({ path, meta }: CheckedGlossary): ContentError[] =>
  meta.terms.flatMap((entry) =>
    ownDuplicates(entry).map((alias) => ({
      path,
      rule: 'glossary-duplicate',
      message: `alias "${alias}" repeats a form of its own term "${entry.term}"`
    }))
  )

const sharedFormErrors = ({ path, meta }: CheckedGlossary): ContentError[] =>
  duplicatesBy(meta.terms.flatMap(entryForms), ({ fold }) => fold).map((group) => ({
    path,
    rule: 'glossary-duplicate',
    message: `form "${group[0].fold}" belongs to several entries: ${group.map(({ term }) => `"${term}"`).join(', ')}`
  }))

export const glossaryFormsRule: Rule = (repo, v) =>
  validGlossaries(repo, v).flatMap((glossary) => [
    ...ownDuplicateErrors(glossary),
    ...sharedFormErrors(glossary)
  ])
