import type { NodeRef } from '../../model.js'

export const nodeKey = ({ cookbook, path }: NodeRef): string => [cookbook, ...path].join('/')

export const nodeDir = (ref: NodeRef): string => `cookbooks/${nodeKey(ref)}`

export const parentKey = ({ cookbook, path }: NodeRef): string => [cookbook, ...path.slice(0, -1)].join('/')

export const nodeName = ({ path }: NodeRef): string => path[path.length - 1]

export const ancestorRefs = ({ cookbook, path }: NodeRef): NodeRef[] =>
  path.slice(0, -1).map((_, index) => ({ cookbook, path: path.slice(0, index + 1) }))
