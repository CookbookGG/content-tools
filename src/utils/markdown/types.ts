export type LineContext = 'text' | 'fenced-code' | 'indented-code' | 'html-comment'

export type DirectiveKind = 'gif' | 'vid' | 'tweet'

export type DirectiveLine = {
  quote: string
  kinds: DirectiveKind[]
  urls: string[]
  invalid: string[]
}

export type FoundDirective = { line: number; directive: DirectiveLine }
