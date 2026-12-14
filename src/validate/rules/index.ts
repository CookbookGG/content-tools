import type { Rule } from '../types.js'
import { cookbookYamlPresentRule } from './cookbookYamlPresent.js'
import { discordMarkupRule } from './discordMarkup.js'
import { duplicateOrderRule } from './duplicateOrder.js'
import { duplicatePostRule } from './duplicatePost.js'
import { glossaryDefinitionRule } from './glossaryDefinition.js'
import { glossaryFormsRule } from './glossaryForms.js'
import { glossaryLinksRule } from './glossaryLinks.js'
import { glossarySlugsRule } from './glossarySlugs.js'
import { legacyItemYamlRule } from './legacyItemYaml.js'
import { maxDepthRule } from './maxDepth.js'
import { mediaDirectiveRule } from './mediaDirective.js'
import { missingGuidesRule } from './missingGuides.js'
import { nameCollisionRule } from './nameCollision.js'
import { orphanYamlRule } from './orphanYaml.js'
import { postAuthorRule } from './postAuthor.js'
import { postBodyRule } from './postBody.js'
import { postCookbookRule } from './postCookbook.js'
import { postDateRule } from './postDate.js'
import { redirectsRule } from './redirects.js'
import { resourceUrlsRule } from './resourceUrls.js'
import { schemaRule } from './schema.js'
import { slugFormatRule } from './slugFormat.js'

export const rules: Rule[] = [
  cookbookYamlPresentRule,
  schemaRule,
  slugFormatRule,
  maxDepthRule,
  nameCollisionRule,
  orphanYamlRule,
  legacyItemYamlRule,
  missingGuidesRule,
  duplicateOrderRule,
  redirectsRule,
  glossaryFormsRule,
  glossarySlugsRule,
  glossaryDefinitionRule,
  glossaryLinksRule,
  resourceUrlsRule,
  mediaDirectiveRule,
  discordMarkupRule,
  postCookbookRule,
  postAuthorRule,
  postDateRule,
  postBodyRule,
  duplicatePostRule
]
