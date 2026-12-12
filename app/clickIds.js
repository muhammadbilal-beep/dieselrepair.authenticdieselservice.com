// Remembers which Google Ads click brought the visitor here, so the quote form
// can send it with the lead. Google adds gclid to the landing page URL, or
// gbraid / wbraid for some iOS traffic.
export const CLICK_ID_NAMES = ['gclid', 'gbraid', 'wbraid']

const STORAGE_KEY = 'google_ads_click'
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000

function toClickIds(read) {
  return Object.fromEntries(CLICK_ID_NAMES.map((name) => [name, String(read(name) ?? '').trim()]))
}

/**
 * Returns all three IDs, with '' for any that are missing. IDs in the URL are
 * saved for 90 days. They replace the whole saved set, so an ID from an older
 * click is never sent together with a newer one.
 */
export function getClickIds() {
  const params = new URLSearchParams(window.location.search)
  const fromUrl = toClickIds((name) => params.get(name))

  // Storage can be blocked or hold something unreadable. The form must still work.
  try {
    if (Object.values(fromUrl).some(Boolean)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ids: fromUrl, expires: Date.now() + MAX_AGE_MS }))
      return fromUrl
    }
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved?.expires > Date.now()) return toClickIds((name) => saved.ids[name])
    localStorage.removeItem(STORAGE_KEY)
  } catch {}

  return fromUrl
}
