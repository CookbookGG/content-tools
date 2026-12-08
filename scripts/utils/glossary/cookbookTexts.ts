import type { ParsedRepo } from '../../../src/model.js'

export const cookbookTexts = (repo: ParsedRepo, cookbook: string): string[] => [
  ...repo.pages.filter(({ ref }) => ref.cookbook === cookbook).map(({ body }) => body),
  ...repo.posts.filter((post) => post.cookbook === cookbook).map(({ body }) => body)
]
