import { legacyGuideHref as guideHref, legacySectionHref as sectionHref } from './legacyRef.js'
import { uniqueBy } from '../../../src/utils/arrays/index.js'
import type { Redirect, Rename } from './types.js'

const sectionRedirect = ({ fromRef, toRef }: Rename): Redirect => ({
  from: sectionHref(fromRef),
  to: sectionHref(toRef)
})

const guideRedirect = ({ fromRef, toRef }: Rename): Redirect => ({
  from: guideHref(fromRef),
  to: guideHref(toRef)
})

const renamesMarkdown = ({ from }: Rename): boolean => from.endsWith('.md')

const guideChanged = ({ fromRef, toRef }: Rename): boolean => fromRef.guide !== toRef.guide

export const toRedirects = (renames: Rename[]): Redirect[] => {
  const markdownRenames = renames.filter(renamesMarkdown)
  return uniqueBy(
    [...markdownRenames.filter(guideChanged).map(guideRedirect), ...markdownRenames.map(sectionRedirect)],
    ({ from }) => from
  )
}
