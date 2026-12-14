import type { ParsedRepo } from '../../model.js'
import type { ResourcesMeta } from '../../types.js'
import type { Validators } from '../types.js'

export type CheckedResources = { cookbook: string; path: string; meta: ResourcesMeta }

export const validResources = (repo: ParsedRepo, v: Validators): CheckedResources[] =>
  repo.resources.flatMap(({ cookbook, path, value }) =>
    v.resources(value) ? [{ cookbook, path, meta: value }] : []
  )
