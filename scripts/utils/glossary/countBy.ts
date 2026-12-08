export const countBy = (items: readonly string[]): [string, number][] =>
  Object.entries(
    items.reduce<Record<string, number>>((counts, item) => ({ ...counts, [item]: (counts[item] ?? 0) + 1 }), {})
  ).sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
