export type ApiSection = { name: string }

export type ApiGuide = { name: string; cookbook: string; sections: ApiSection[] }

export type ApiCookbook = {
  name: string
  bannerUrl: string | null
  avatarUrl: string | null
  guides: ApiGuide[]
}
