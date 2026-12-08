import type { ContentError } from '../../model.js'
import type { GlossaryEntry } from '../../types.js'
import type { Rule } from '../types.js'
import { validGlossaries, type CheckedGlossary } from '../utils/validGlossaries.js'

const blockMarker = /^(?:#{1,6}(?:\s|$)|>|[-*+]\s|\||\d+[.)]\s)/

const bareUrl = /^https?:\/\/\S+$/i

const definitionProblems = ({ definition }: GlossaryEntry): string[] => [
  ...(/[\r\n]/.test(definition) ? ['contains a line break'] : []),
  ...(blockMarker.test(definition.trim()) ? ['starts with a block marker'] : []),
  ...(bareUrl.test(definition.trim()) ? ['is a bare URL'] : [])
]

const definitionErrors = ({ path, meta }: CheckedGlossary): ContentError[] =>
  meta.terms.flatMap((entry) =>
    definitionProblems(entry).map((problem) => ({
      path,
      rule: 'glossary-definition',
      message: `definition of "${entry.term}" must be a single inline paragraph but ${problem}`
    }))
  )

export const glossaryDefinitionRule: Rule = (repo, v) => validGlossaries(repo, v).flatMap(definitionErrors)
