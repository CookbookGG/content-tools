import { lineContexts, parseDirectiveLine, type DirectiveLine } from '../../../src/utils/markdown/index.js'
import { mediaKindOf } from './mediaKind.js'
import { normalizeMediaUrl } from './normalizeMediaUrl.js'
import { toMarkdownLines } from './toMarkdownLines.js'
import type { Block, Converted, Normalized, Unconvertible } from './types.js'

type Piece = {
  block: Block
  converted: Converted[]
  unconvertible: Unconvertible[]
  normalized: Normalized[]
}

export type Conversion = {
  blocks: Block[]
  converted: Converted[]
  unconvertible: Unconvertible[]
  normalized: Normalized[]
}

const keepPiece = (line: string): Piece => ({
  block: { lines: [line] },
  converted: [],
  unconvertible: [],
  normalized: []
})

const rejectReason = ({ urls, invalid }: DirectiveLine): string | null =>
  urls.length === 0 ? 'no url' : invalid.length > 0 ? `not a url: ${invalid.join(' ')}` : null

const rejectPiece = (line: string, number: number, reason: string): Piece => ({
  ...keepPiece(line),
  unconvertible: [{ line: number, text: line, reason }]
})

const convertPiece = (line: string, number: number, directive: DirectiveLine): Piece => {
  const urls = directive.urls.map(normalizeMediaUrl)
  return {
    block: { lines: toMarkdownLines(urls, directive.quote), quote: directive.quote },
    converted: [{ line: number, urls, kinds: urls.map(mediaKindOf) }],
    unconvertible: [],
    normalized: directive.urls.flatMap((from, index) =>
      from === urls[index] ? [] : [{ from, to: urls[index] }]
    )
  }
}

const pieceFor = (line: string, number: number, directive: DirectiveLine | null): Piece => {
  if (!directive) return keepPiece(line)
  const reason = rejectReason(directive)
  return reason ? rejectPiece(line, number, reason) : convertPiece(line, number, directive)
}

const toPiece = (contexts: readonly string[]) => (line: string, index: number): Piece =>
  pieceFor(line, index + 1, contexts[index] === 'text' ? parseDirectiveLine(line) : null)

export const convertDirectiveLines = (lines: readonly string[]): Conversion => {
  const pieces = lines.map(toPiece(lineContexts(lines)))
  return {
    blocks: pieces.map(({ block }) => block),
    converted: pieces.flatMap(({ converted }) => converted),
    unconvertible: pieces.flatMap(({ unconvertible }) => unconvertible),
    normalized: pieces.flatMap(({ normalized }) => normalized)
  }
}
