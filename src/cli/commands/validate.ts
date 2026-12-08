import { resolve } from 'node:path'
import { readContentFiles } from '../../fs/readContentFiles.js'
import type { ValidationResult } from '../../model.js'
import { parseRepo } from '../../parse/parseRepo.js'
import { formatErrors } from '../../validate/formatErrors.js'
import { validateRepo } from '../../validate/validateRepo.js'

const summarize = (result: ValidationResult & { ok: true }): string =>
  `content valid: ${result.repo.cookbooks.length} cookbooks, ${result.repo.pages.length} pages, ${result.repo.folders.length} folders, ${result.repo.posts.length} posts`

const printReport = (result: ValidationResult): void =>
  result.ok ? console.log(summarize(result)) : console.error(formatErrors(result.errors))

const exitWithStatus = (result: ValidationResult): void => {
  process.exitCode = result.ok ? 0 : 1
}

export const validate = async (contentPath: string): Promise<void> => {
  const files = await readContentFiles(resolve(contentPath))
  const result = validateRepo(parseRepo(files))
  printReport(result)
  exitWithStatus(result)
}
