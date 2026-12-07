import { parseDirectiveLine } from '../../../src/utils/markdown/index.js'

const HTTP_LINE = /^\s*https?:\/\/\S+\s*$/i

const isDanglingPrefix = (line: string | undefined): boolean => {
  const directive = line === undefined ? null : parseDirectiveLine(line)
  return directive !== null && directive.urls.length === 0 && directive.invalid.length === 0
}

const startsDangling = (lines: readonly string[], index: number): boolean =>
  isDanglingPrefix(lines[index]) && HTTP_LINE.test(lines[index + 1] ?? '')

const joinAt = (lines: readonly string[], index: number): string[] => {
  if (startsDangling(lines, index)) return [`${lines[index].trimEnd()}${lines[index + 1].trim()}`]
  return startsDangling(lines, index - 1) ? [] : [lines[index]]
}

export const joinDanglingPrefix = (lines: readonly string[]): string[] =>
  lines.flatMap((_, index) => joinAt(lines, index))
