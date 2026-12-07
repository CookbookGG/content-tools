export type LegacyRef = { cookbook: string; guide: string; section: string }

const legacyPathPattern = /^cookbooks\/([^/]+)\/([^/]+)\/([^/]+)\.(?:md|yaml)$/

export const parseLegacyPath = (rel: string): LegacyRef | null => {
  const match = legacyPathPattern.exec(rel)
  return match ? { cookbook: match[1], guide: match[2], section: match[3] } : null
}

export const legacyGuideHref = ({ cookbook, guide }: LegacyRef): string => `/${cookbook}/${guide}`

export const legacySectionHref = ({ cookbook, guide, section }: LegacyRef): string =>
  `/${cookbook}/${guide}/${section}`
