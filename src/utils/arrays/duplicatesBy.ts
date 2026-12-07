import { groupBy } from './groupBy.js'

export const duplicatesBy = <T>(items: readonly T[], keyOf: (t: T) => string): T[][] =>
  Object.values(groupBy(items, keyOf)).filter((group) => group.length > 1)
