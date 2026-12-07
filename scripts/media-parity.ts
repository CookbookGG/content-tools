import { resolve } from 'node:path'
import { readMediaByPage } from './utils/html/index.js'
import { diffMedia } from './utils/media/diffMedia.js'
import { formatParity } from './utils/media/formatParity.js'
import { normalizeMediaUrl } from './utils/media/index.js'

const main = async (beforeDir: string | undefined, afterDir: string | undefined): Promise<void> => {
  if (beforeDir === undefined || afterDir === undefined) throw new Error('usage: media-parity <beforeDir> <afterDir>')
  const before = await readMediaByPage(resolve(beforeDir))
  const after = await readMediaByPage(resolve(afterDir))
  console.log(formatParity(before, after, diffMedia(before, after, normalizeMediaUrl)))
}

const [beforeDir, afterDir] = process.argv.slice(2)

await main(beforeDir, afterDir)
