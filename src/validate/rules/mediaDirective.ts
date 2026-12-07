import type { ContentError, ParsedPage } from '../../model.js'
import { findDirectiveLines } from '../../utils/markdown/index.js'
import type { FoundDirective } from '../../utils/markdown/index.js'
import type { Rule } from '../types.js'

const messageFor = ({ line, directive }: FoundDirective): string =>
  `line ${line}: custom directive "${directive.kinds[0]}:"; put the URL on its own line (images as ![](url)), and delete tweet: lines`

const toError = (page: ParsedPage) => (found: FoundDirective): ContentError => ({
  path: page.path,
  rule: 'media-directive',
  message: messageFor(found)
})

export const mediaDirectiveRule: Rule = (repo) =>
  repo.pages.flatMap((page) => findDirectiveLines(page.body).map(toError(page)))
