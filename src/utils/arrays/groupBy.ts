export const groupBy = <T>(items: readonly T[], keyOf: (t: T) => string): Record<string, T[]> =>
  items.reduce<Record<string, T[]>>(
    (groups, item) => ({ ...groups, [keyOf(item)]: [...(groups[keyOf(item)] ?? []), item] }),
    {}
  )
