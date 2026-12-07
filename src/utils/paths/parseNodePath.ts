import type { NodeRef } from '../../model.js'

const withoutExtension = (name: string): string => name.replace(/\.(?:md|yaml)$/, '')

const hasContentExtension = (name: string): boolean => /\.(?:md|yaml)$/.test(name)

export const parseNodePath = (rel: string): NodeRef | null => {
  const [root, cookbook, ...rest] = rel.split('/')
  const last = rest[rest.length - 1]
  return root === 'cookbooks' && cookbook !== undefined && rest.length > 0 && hasContentExtension(last)
    ? { cookbook, path: [...rest.slice(0, -1), withoutExtension(last)] }
    : null
}
