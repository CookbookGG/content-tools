export type MediaKind = 'video' | 'image' | 'youtube' | 'link'

export type Converted = { line: number; urls: string[]; kinds: MediaKind[] }

export type Unconvertible = { line: number; text: string; reason: string }

export type Normalized = { from: string; to: string }

export type Block = { lines: string[]; quote?: string }

export type MigrationResult = {
  text: string
  converted: Converted[]
  unconvertible: Unconvertible[]
  normalized: Normalized[]
  templatesRemoved: number
  tweetsRemoved: number
}
