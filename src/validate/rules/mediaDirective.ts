import type { ContentError, ParsedPage } from '../../model.js'
import { findDirectiveLines } from '../../utils/markdown/index.js'
import type { FoundDirective } from '../../utils/markdown/index.js'
import type { Rule } from '../types.js'

const adviceFor = (kind: string): string =>
  kind === 'tweet' ? 'delete the line' : 'put the URL on its own line (images as ![](url))'

const messageFor = ({ line, directive }: FoundDirective): string =>
  `line ${line}: custom directive "${directive.kinds[0]}:"; ${adviceFor(directive.kinds[0])}`

const toError = (page: ParsedPage) => (found: FoundDirective): ContentError => ({
  path: page.path,
  rule: 'media-directive',
  message: messageFor(found)
})

export const mediaDirectiveRule: Rule = (repo) =>
  repo.pages.flatMap((page) => findDirectiveLines(page.body).map(toError(page)))
