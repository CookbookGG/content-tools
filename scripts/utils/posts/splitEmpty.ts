import type { BuiltPost } from './types.js'

const isEmpty = ({ migration }: BuiltPost): boolean => migration.text.trim() === ''

export const splitEmpty = (built: readonly BuiltPost[]): { empty: BuiltPost[]; filled: BuiltPost[] } => ({
  empty: built.filter(isEmpty),
  filled: built.filter((entry) => !isEmpty(entry))
})
