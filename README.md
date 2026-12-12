# Diesel Repair in Pensacola, FL | Authentic Diesel Services

Static Next.js 16.5.1 landing page for Authentic Diesel Services.

## Use the ready-made site
The `out` folder is the finished static website. Upload everything inside `out`
to your host (Netlify, Vercel, Cloudflare Pages, cPanel, S3, etc.).

## Edit and rebuild
```bash
npm install
npm run dev      # preview at http://localhost:3000
npm run build    # makes resized images, then builds the static site into /out
```

## Images
- Original images live in `assets/images` (WebP, PNG or JPG).
- Pages use them with the Next.js `<Image>` component: `src="/images/name.webp"`.
- Before each build, `scripts/optimize-images.mjs` makes sizes
  64, 128, 256, 384, 640, 828, 1080, 1200, 1920 px wide in `public/_img`.
  `image-loader.js` picks the right size for each screen.
- To swap a picture, replace the file in `assets/images` with one that has the same name, then run `npm run build`.

## Hosting in a sub-folder
If this page lives at a path like `example.com/diesel-repair-pensacola/`, build with:
```bash
NEXT_PUBLIC_BASE_PATH=/diesel-repair-pensacola npm run build
```

## Tracking
Google Tag Manager loads on every page from `app/layout.js`. Its container ID is `GTM_ID` in `app/config.js`. Add or change tags in Tag Manager, not in the code.
