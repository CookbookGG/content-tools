import type { Rule } from '../types.js'
import { cookbookYamlPresentRule } from './cookbookYamlPresent.js'
import { duplicateOrderRule } from './duplicateOrder.js'
import { missingGuidesRule } from './missingGuides.js'
import { orphanYamlRule } from './orphanYaml.js'
import { redirectsRule } from './redirects.js'
import { schemaRule } from './schema.js'
import { slugFormatRule } from './slugFormat.js'

export const rules: Rule[] = [
  cookbookYamlPresentRule,
  schemaRule,
  slugFormatRule,
  orphanYamlRule,
  missingGuidesRule,
  duplicateOrderRule,
  redirectsRule
]
