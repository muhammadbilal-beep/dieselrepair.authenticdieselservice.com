// Makes one WebP per width listed in next.config.mjs for every image in assets/images.
// Output: public/_img/<name>-<width>.webp
import { readdir, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const WIDTHS = [64, 128, 256, 384, 640, 828, 1080, 1200, 1920]
const SRC = path.join(process.cwd(), 'assets', 'images')
const OUT = path.join(process.cwd(), 'public', '_img')

await mkdir(OUT, { recursive: true })
const files = (await readdir(SRC)).filter((f) => /\.(webp|png|jpe?g)$/i.test(f))
let made = 0
for (const file of files) {
  const name = file.replace(/\.[^.]+$/, '')
  const input = path.join(SRC, file)
  const srcTime = (await stat(input)).mtimeMs
  for (const w of WIDTHS) {
    const out = path.join(OUT, `${name}-${w}.webp`)
    try {
      if ((await stat(out)).mtimeMs >= srcTime) continue
    } catch {}
    await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toFile(out)
    made++
  }
}
console.log(`optimize-images: ${files.length} images, ${made} new files in public/_img`)
