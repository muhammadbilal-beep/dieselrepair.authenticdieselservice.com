/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const nextConfig = {
  // Build a fully static site into the /out folder
  output: 'export',
  trailingSlash: true,
  basePath,
  images: {
    // Static export has no image server, so images are resized ahead of time
    // by scripts/optimize-images.mjs and picked by image-loader.js
    loader: 'custom',
    loaderFile: './image-loader.js',
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
    qualities: [75],
  },
}

export default nextConfig
