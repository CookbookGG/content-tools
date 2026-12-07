import { countBy } from '../collections/index.js'
import { hostOf, mediaKindOf } from './mediaKind.js'
import { isUnresolvedImgurPage } from './normalizeMediaUrl.js'
import type { MigrationResult } from './types.js'

export type FileMigration = { path: string; original: string; result: MigrationResult }

const INLINE_CODE_DIRECTIVE = /`[^`]*\b(?:gif|vid|tweet):[^`]*`/i

const sum = (numbers: readonly number[]): number => numbers.reduce((total, value) => total + value, 0)

const formatCounts = (title: string, counts: Record<string, number>): string[] => [
  `${title}:`,
  ...Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .map(([key, count]) => `  ${key} ${count}`)
]

const hasChanged = ({ original, result }: FileMigration): boolean => original !== result.text

const urlsOf = (files: readonly FileMigration[]): string[] =>
  files.flatMap(({ result }) => result.converted.flatMap(({ urls }) => urls))

const locate = (path: string, line: number, text: string): string => `${path}:${line} ${text}`

const unconvertibleLines = (files: readonly FileMigration[]): string[] =>
  files.flatMap(({ path, result }) =>
    result.unconvertible.map(({ line, text, reason }) => `${locate(path, line, text)} (${reason})`)
  )

const unresolvedImgur = (files: readonly FileMigration[]): string[] =>
  files.flatMap(({ path, result }) =>
    result.converted.flatMap(({ line, urls }) =>
      urls.filter(isUnresolvedImgurPage).map((url) => locate(path, line, url))
    )
  )

const discordUrls = (files: readonly FileMigration[]): string[] =>
  urlsOf(files).filter((url) => hostOf(url).includes('discord'))

const emptyBodies = (files: readonly FileMigration[]): string[] =>
  files.filter(({ result }) => result.text.trim() === '' && result.templatesRemoved > 0).map(({ path }) => path)

const multiUrlBlocks = (files: readonly FileMigration[]): number =>
  sum(files.map(({ result }) => result.converted.filter(({ urls }) => urls.length > 1).length))

const inlineCodeMentions = (files: readonly FileMigration[]): string[] =>
  files.flatMap(({ path, original }) =>
    original
      .split('\n')
      .flatMap((text, index) => (INLINE_CODE_DIRECTIVE.test(text) ? [locate(path, index + 1, text)] : []))
  )

const section = (title: string, lines: readonly string[]): string[] =>
  lines.length === 0 ? [] : [`${title} (${lines.length}):`, ...lines.map((line) => `  ${line}`)]

export const formatReport = (files: readonly FileMigration[], apply: boolean): string => {
  const urls = urlsOf(files)
  return [
    `files changed: ${files.filter(hasChanged).length}${apply ? '' : ' (dry run, pass --apply)'}`,
    `converted lines: ${sum(files.map(({ result }) => result.converted.length))}`,
    `tweet lines removed: ${sum(files.map(({ result }) => result.tweetsRemoved))}`,
    `template lines removed: ${sum(files.map(({ result }) => result.templatesRemoved))}`,
    `multi-url blocks: ${multiUrlBlocks(files)}`,
    `normalized urls: ${sum(files.map(({ result }) => result.normalized.length))}`,
    ...formatCounts('urls by kind', countBy(urls, mediaKindOf)),
    ...formatCounts('urls by host', countBy(urls, hostOf)),
    ...section('files with an empty body', emptyBodies(files)),
    ...section('unresolved imgur page urls', unresolvedImgur(files)),
    ...section('discord cdn urls', discordUrls(files)),
    ...section('inline code mentions', inlineCodeMentions(files)),
    ...section('unconvertible lines', unconvertibleLines(files))
  ].join('\n')
}
