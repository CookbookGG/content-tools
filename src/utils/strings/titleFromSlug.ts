const capitalize = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1)

export const titleFromSlug = (s: string): string =>
  s
    .split('-')
    .filter((word) => word.length > 0)
    .map(capitalize)
    .join(' ')
