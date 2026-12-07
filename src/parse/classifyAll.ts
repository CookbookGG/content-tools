import type { FileKind, RawFile } from '../model.js'
import { classifyFile } from './classifyFile.js'

export type ClassifiedFile = { file: RawFile; kind: FileKind }

export const classifyAll = (files: readonly RawFile[]): ClassifiedFile[] =>
  files.map((file) => ({ file, kind: classifyFile(file.path) }))
