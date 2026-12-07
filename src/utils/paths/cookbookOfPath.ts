export const cookbookOfPath = (path: string): string | null => {
  const [root, cookbook, ...rest] = path.split('/')
  return root === 'cookbooks' && rest.length > 0 ? cookbook : null
}
