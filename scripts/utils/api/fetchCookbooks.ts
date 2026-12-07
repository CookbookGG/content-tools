import { fetchJson } from './fetchJson.js'
import type { ApiCookbook } from './types.js'

const apiBase = 'https://api.dev-cookbook.com'

type ApiCookbookRaw = Omit<ApiCookbook, 'guides'> & {
  guides: Array<Omit<ApiCookbook['guides'][number], 'cookbook'>>
}

const normalize = (raw: ApiCookbookRaw): ApiCookbook => ({
  name: raw.name,
  bannerUrl: raw.bannerUrl ?? null,
  avatarUrl: raw.avatarUrl ?? null,
  guides: raw.guides.map((guide) => ({
    name: guide.name,
    cookbook: raw.name,
    sections: guide.sections.map(({ name }) => ({ name }))
  }))
})

const fetchCookbook = async ({ name }: { name: string }): Promise<ApiCookbook> =>
  normalize(await fetchJson<ApiCookbookRaw>(`${apiBase}/cookbookName/${name}`))

export const fetchCookbooks = async (): Promise<ApiCookbook[]> => {
  const summaries = await fetchJson<Array<{ name: string }>>(`${apiBase}/cookbooks`)
  return Promise.all(summaries.map(fetchCookbook))
}
