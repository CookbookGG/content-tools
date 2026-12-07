import type { LegacyRef } from './legacyRef.js'

export type Rename = { from: string; to: string; fromRef: LegacyRef; toRef: LegacyRef }

export type Redirect = { from: string; to: string }
