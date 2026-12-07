import type { SectionRef } from '../../../src/model.js'

export type Rename = { from: string; to: string; fromRef: SectionRef; toRef: SectionRef }

export type Redirect = { from: string; to: string }
