import type { ParsedRepo } from '../../../src/model.js'
import { cookbookTags } from './cookbookTags.js'
import { cookbookTexts } from './cookbookTexts.js'
import { countCapsTokens, countForeignTerms } from './countForeignTerms.js'
import { countBy } from './countBy.js'
import { foreignTerms } from './foreignTerms.js'

const formatCounts = (counts: readonly [string, number][], limit: number): string =>
  counts.length === 0 ? '  (none)' : counts.slice(0, limit).map(([name, count]) => `  ${name}: ${count}`).join('\n')

const section = (title: string, body: string): string => `${title}\n${body}`

const cookbookReport = (repo: ParsedRepo, cookbook: string): string => {
  const texts = cookbookTexts(repo, cookbook)
  return [
    `== ${cookbook}`,
    section('top post tags', formatCounts(countBy(cookbookTags(repo, cookbook)), 15)),
    section('all-caps tokens', formatCounts(countCapsTokens(texts), 30)),
    section('terms from other glossaries', formatCounts(countForeignTerms(texts, foreignTerms(repo, cookbook)), 30))
  ].join('\n')
}

export const candidateReport = (repo: ParsedRepo): string =>
  repo.cookbookSlugs.map((cookbook) => cookbookReport(repo, cookbook)).join('\n\n')
