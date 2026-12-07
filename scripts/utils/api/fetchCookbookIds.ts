import { fetchJson } from './fetchJson.js'
import type { ApiCookbookRef } from './types.js'

export const fetchCookbookIds = async (api: string): Promise<ApiCookbookRef[]> => {
  const cookbooks = await fetchJson<ApiCookbookRef[]>(`${api}/cookbooks`)
  return cookbooks.map(({ id, name }) => ({ id, name }))
}
