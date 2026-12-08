import type { ParsedRepo } from '../../../src/model.js'
import { foldForm } from '../../../src/utils/glossary/index.js'
import { isRecord } from '../../../src/utils/guards/isRecord.js'

const termsOf = (value: unknown): string[] =>
  isRecord(value) && Array.isArray(value.terms)
    ? value.terms.flatMap((entry: unknown) => (isRecord(entry) && typeof entry.term === 'string' ? [entry.term] : []))
    : []

export const foreignTerms = (repo: ParsedRepo, cookbook: string): string[] =>
  repo.glossaries.filter((glossary) => glossary.cookbook !== cookbook).flatMap(({ value }) => termsOf(value).map(foldForm))
