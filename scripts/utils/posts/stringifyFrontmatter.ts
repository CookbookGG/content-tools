import { Document, visit } from 'yaml'

export const stringifyFrontmatter = (data: unknown): string => {
  const doc = new Document(data)
  visit(doc, {
    Seq: (_key, node) => {
      node.flow = true
    }
  })
  return doc.toString({ lineWidth: 0, flowCollectionPadding: false })
}
