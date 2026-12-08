import type { ContentError } from '../../model.js'
import type { GlossaryEntry } from '../../types.js'
import { rootLinks } from '../../utils/markdown/index.js'
import { knownTargets } from '../../utils/paths/index.js'
import type { Rule } from '../types.js'
import { validGlossaries, type CheckedGlossary } from '../utils/validGlossaries.js'

const linkPath = (link: string): string => {
  const path = link.split(/[#?]/)[0]
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

const entryTexts = ({ definition, body }: GlossaryEntry): string[] => [definition, ...(body === undefined ? [] : [body])]

const markdownOf = ({ intro, terms }: CheckedGlossary['meta']): string[] => [
  ...(intro === undefined ? [] : [intro]),
  ...terms.flatMap(entryTexts)
]

const seeErrors = (targets: ReadonlySet<string>, { cookbook, path, meta }: CheckedGlossary): ContentError[] =>
  meta.terms.flatMap(({ term, see = [] }) =>
    see
      .filter((node) => !targets.has(`/${cookbook}/${node}`))
      .map((node) => ({
        path,
        rule: 'glossary-link',
        message: `see "${node}" of term "${term}" is not a page or folder of ${cookbook}`
      }))
  )

const linkErrors = (targets: ReadonlySet<string>, { path, meta }: CheckedGlossary): ContentError[] =>
  markdownOf(meta)
    .flatMap(rootLinks)
    .filter((link) => !targets.has(linkPath(link)))
    .map((link) => ({ path, rule: 'glossary-link', message: `link "${link}" does not match any cookbook, folder or page` }))

export const glossaryLinksRule: Rule = (repo, v) => {
  const targets = knownTargets(repo)
  return validGlossaries(repo, v).flatMap((glossary) => [
    ...seeErrors(targets, glossary),
    ...linkErrors(targets, glossary)
  ])
}
