export const cleanSlug = (s: string, typos: Record<string, string>): string =>
  s
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 0)
    .map((word) => typos[word] ?? word)
    .join('-')
