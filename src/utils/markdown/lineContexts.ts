import type { LineContext } from './types.js'

type ScanState = {
  contexts: LineContext[]
  fence: string | null
  inComment: boolean
  indentedAllowed: boolean
}

const FENCE_OPEN = /^ {0,3}(`{3,}|~{3,})/
const COMMENT_OPEN = /^\s*<!--/
const INDENTED = /^( {4}|\t)/
const HEADING = /^ {0,3}#{1,6}(\s|$)/

const isBlank = (line: string): boolean => line.trim() === ''

const closesFence = (line: string, fence: string): boolean =>
  new RegExp(`^ {0,3}${fence[0]}{${fence.length},}\\s*$`).test(line)

const withContext = (state: ScanState, context: LineContext, patch: Partial<ScanState>): ScanState => ({
  ...state,
  ...patch,
  contexts: [...state.contexts, context]
})

const scanInFence = (state: ScanState, line: string, fence: string): ScanState =>
  withContext(state, 'fenced-code', { fence: closesFence(line, fence) ? null : fence, indentedAllowed: false })

const scanInComment = (state: ScanState, line: string): ScanState =>
  withContext(state, 'html-comment', { inComment: !line.includes('-->'), indentedAllowed: false })

const scanFreeLine = (state: ScanState, line: string): ScanState => {
  const fence = FENCE_OPEN.exec(line)?.[1]
  if (fence) return withContext(state, 'fenced-code', { fence, indentedAllowed: false })
  if (COMMENT_OPEN.test(line)) {
    return withContext(state, 'html-comment', { inComment: !line.includes('-->'), indentedAllowed: false })
  }
  if (INDENTED.test(line) && state.indentedAllowed && !isBlank(line)) {
    return withContext(state, 'indented-code', { indentedAllowed: true })
  }
  return withContext(state, 'text', { indentedAllowed: isBlank(line) || HEADING.test(line) })
}

const scanLine = (state: ScanState, line: string): ScanState =>
  state.fence !== null
    ? scanInFence(state, line, state.fence)
    : state.inComment
      ? scanInComment(state, line)
      : scanFreeLine(state, line)

const initialState: ScanState = { contexts: [], fence: null, inComment: false, indentedAllowed: true }

export const lineContexts = (lines: readonly string[]): LineContext[] =>
  lines.reduce(scanLine, initialState).contexts
