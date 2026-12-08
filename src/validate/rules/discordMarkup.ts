import type { ContentError } from '../../model.js'
import { findDiscordMarkupLines } from '../../utils/markdown/index.js'
import type { Rule } from '../types.js'

type Bodied = { path: string; body: string }

const toError = (page: Bodied) => (line: number): ContentError => ({
  path: page.path,
  rule: 'discord-markup',
  message: `line ${line}: discord mention, channel or emoji markup; remove it`
})

export const discordMarkupRule: Rule = (repo) =>
  [...repo.pages, ...repo.posts].flatMap((page) => findDiscordMarkupLines(page.body).map(toError(page)))
