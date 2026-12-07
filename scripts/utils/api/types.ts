export type ApiSection = { name: string }

export type ApiGuide = { name: string; cookbook: string; sections: ApiSection[] }

export type ApiCookbook = {
  name: string
  bannerUrl: string | null
  avatarUrl: string | null
  guides: ApiGuide[]
}

export type ApiCookbookRef = { id: string; name: string }

export type ApiUser = {
  id: string
  discordUsername?: string
  socialLinks?: Record<string, string>
}

export type ApiPost = {
  id: string
  cookbook: string
  user: ApiUser
  body: string
  tags: Array<{ name: string }>
}
