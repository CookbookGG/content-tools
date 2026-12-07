import { mediaKindOf } from './mediaKind.js'

const quotePrefix = (quote: string): string => (quote === '' ? '' : `${quote.trimEnd()} `)

const toMarkdownLine = (url: string): string => (mediaKindOf(url) === 'image' ? `![](${url})` : url)

export const toMarkdownLines = (urls: readonly string[], quote: string): string[] =>
  urls.map((url) => `${quotePrefix(quote)}${toMarkdownLine(url)}`)
