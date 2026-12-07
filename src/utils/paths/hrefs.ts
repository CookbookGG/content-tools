import type { NodeRef } from '../../model.js'

export const cookbookHref = (cookbook: string): string => `/${cookbook}`

export const nodeHref = ({ cookbook, path }: NodeRef): string => `/${[cookbook, ...path].join('/')}`
