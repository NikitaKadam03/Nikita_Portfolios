import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import sharp from 'sharp'

const ROOT = new URL('..', import.meta.url).pathname
const PUBLIC_DIR = join(ROOT, 'public')
const OUTPUT_DIR = join(PUBLIC_DIR, '_optimized')
const MANIFEST_PATH = join(ROOT, 'src', 'generated', 'imageManifest.json')

const WIDTHS = [320, 480, 640, 800, 1200]
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg'])

async function ensureDir(path) {
  await mkdir(path, { recursive: true })
}

function toSrcPath(relativePath) {
  return `/${relativePath.replace(/\\/g, '/')}`
}

async function buildPlaceholder(buffer) {
  const { data, info } = await sharp(buffer)
    .resize(16, null, { withoutEnlargement: true })
    .webp({ quality: 20 })
    .toBuffer({ resolveWithObject: true })

  return `data:image/webp;base64,${data.toString('base64')}`
}

async function optimizeImage(filePath, fileName) {
  const ext = extname(fileName).toLowerCase()
  if (!IMAGE_EXTENSIONS.has(ext)) return null

  const slug = basename(fileName, ext)
  const outDir = join(OUTPUT_DIR, slug)
  await ensureDir(outDir)

  const buffer = await readFile(filePath)
  const metadata = await sharp(buffer).metadata()
  const originalWidth = metadata.width ?? 1200
  const originalHeight = metadata.height ?? 800
  const targetWidths = WIDTHS.filter((width) => width <= originalWidth)
  const widths = targetWidths.length > 0 ? targetWidths : [originalWidth]

  const placeholder = await buildPlaceholder(buffer)
  const sources = { avif: {}, webp: {} }

  for (const width of widths) {
    const avifPath = join(outDir, `${slug}-${width}.avif`)
    const webpPath = join(outDir, `${slug}-${width}.webp`)

    await sharp(buffer)
      .resize(width, null, { withoutEnlargement: true })
      .avif({ quality: 55, effort: 4 })
      .toFile(avifPath)

    await sharp(buffer)
      .resize(width, null, { withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(webpPath)

    sources.avif[width] = toSrcPath(`_optimized/${slug}/${slug}-${width}.avif`)
    sources.webp[width] = toSrcPath(`_optimized/${slug}/${slug}-${width}.webp`)
  }

  const largestWidth = widths[widths.length - 1]
  const fallback = sources.webp[largestWidth]

  return {
    key: toSrcPath(fileName),
    entry: {
      width: originalWidth,
      height: originalHeight,
      aspectRatio: originalWidth / originalHeight,
      placeholder,
      sources,
      fallback,
      lcpSrc: sources.webp[Math.min(640, largestWidth)] ?? fallback,
    },
  }
}

async function main() {
  await ensureDir(join(ROOT, 'src', 'generated'))
  await ensureDir(OUTPUT_DIR)

  const files = await readdir(PUBLIC_DIR)
  const manifest = {}

  for (const fileName of files) {
    const filePath = join(PUBLIC_DIR, fileName)
    const result = await optimizeImage(filePath, fileName)
    if (result) manifest[result.key] = result.entry
  }

  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`Optimized ${Object.keys(manifest).length} images → ${MANIFEST_PATH}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
