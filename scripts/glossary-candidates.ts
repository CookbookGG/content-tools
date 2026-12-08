import { resolve } from 'node:path'
import { readContentFiles } from '../src/fs/readContentFiles.js'
import { parseRepo } from '../src/parse/parseRepo.js'
import { candidateReport } from './utils/glossary/report.js'

const contentPath = resolve(process.argv[2] ?? '.')

console.log(candidateReport(parseRepo(await readContentFiles(contentPath))))
