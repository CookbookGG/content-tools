const frontmatterPattern = /^---\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)([\s\S]*)$/

export type SplitDocument = { frontmatter: string | null; body: string }

export const splitFrontmatter = (text: string): SplitDocument => {
  const match = frontmatterPattern.exec(text)
  return match === null ? { frontmatter: null, body: text } : { frontmatter: match[1] ?? '', body: match[2] }
}
