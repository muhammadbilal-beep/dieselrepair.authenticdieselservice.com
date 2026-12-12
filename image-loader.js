'use client'

// Picks the pre-built WebP that matches the width the browser asked for.
// Files are made by scripts/optimize-images.mjs (runs before every build).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default function imageLoader({ src, width }) {
  const match = src.match(/^\/images\/(.+)\.(webp|png|jpe?g)$/i)
  if (!match) return basePath + src
  return `${basePath}/_img/${match[1]}-${width}.webp`
}
