import { unlink } from 'node:fs/promises'
import { join } from 'node:path'
import manifest from '../src/generated/imageManifest.json' with { type: 'json' }

const DIST_DIR = new URL('../dist', import.meta.url).pathname

async function main() {
  let removed = 0

  for (const src of Object.keys(manifest)) {
    if (!src.endsWith('.png')) continue

    const filePath = join(DIST_DIR, src.slice(1))
    try {
      await unlink(filePath)
      removed += 1
    } catch {
      // File may already be absent in dist.
    }
  }

  console.log(`Removed ${removed} unoptimized PNG(s) from dist`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
