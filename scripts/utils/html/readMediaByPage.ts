import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { extractMedia, type PageMedia } from './extractMedia.js'
import { listHtmlFiles } from './listHtmlFiles.js'

export type MediaByPage = Record<string, PageMedia>

export const readMediaByPage = async (root: string): Promise<MediaByPage> => {
  const pages = await listHtmlFiles(root)
  const media = await Promise.all(pages.map(async (page) => extractMedia(await readFile(join(root, page), 'utf8'))))
  return Object.fromEntries(pages.map((page, index) => [page, media[index]]))
}
