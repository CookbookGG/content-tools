import { fetchJson } from './fetchJson.js'
import type { ApiPost } from './types.js'

const PAGE_SIZE = 200

const pageUrl = (api: string, cookbookId: string, skip: number): string =>
  `${api}/cookbooks/${cookbookId}/posts?options%5Bskip%5D=${skip}&options%5Blimit%5D=${PAGE_SIZE}`

export const fetchPosts = async (api: string, cookbookId: string, skip = 0): Promise<ApiPost[]> => {
  const page = await fetchJson<ApiPost[]>(pageUrl(api, cookbookId, skip))
  return page.length < PAGE_SIZE ? page : [...page, ...(await fetchPosts(api, cookbookId, skip + PAGE_SIZE))]
}
