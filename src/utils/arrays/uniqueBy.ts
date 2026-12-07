export const uniqueBy = <T>(items: readonly T[], keyOf: (t: T) => string): T[] =>
  [...new Map(items.map((item) => [keyOf(item), item])).values()]
