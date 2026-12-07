import { objectIdDate } from './objectIdDate.js'
import { stringifyFrontmatter } from './stringifyFrontmatter.js'
import type { LegacyPost, PostFile } from './types.js'

const SLUG_LENGTH = 7

const withTags = (tags: readonly string[]): { tags?: string[] } => (tags.length === 0 ? {} : { tags: [...tags] })

export const toPostFile = (post: LegacyPost, authorKey: string, tags: readonly string[], body: string): PostFile => {
  const date = objectIdDate(post.id)
  const frontmatter = stringifyFrontmatter({ date, author: authorKey, ...withTags(tags) })
  return {
    path: `posts/${post.cookbook}/${date.slice(0, 10)}-${post.id.slice(-SLUG_LENGTH)}.md`,
    text: `---\n${frontmatter}---\n${body}\n`
  }
}
