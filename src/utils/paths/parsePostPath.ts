const postPattern = /^posts\/([^/]+)\/(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/

export type PostPath = { cookbook: string; slug: string; day: string }

export const parsePostPath = (rel: string): PostPath | null => {
  const match = postPattern.exec(rel)
  return match === null ? null : { cookbook: match[1], day: match[2], slug: match[3] }
}
