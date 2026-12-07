import type { GuideRef, SectionRef } from '../../model.js'

export const cookbookHref = (cookbook: string): string => `/${cookbook}`

export const guideHref = ({ cookbook, guide }: GuideRef): string => `/${cookbook}/${guide}`

export const sectionHref = ({ cookbook, guide, section }: SectionRef): string =>
  `/${cookbook}/${guide}/${section}`
