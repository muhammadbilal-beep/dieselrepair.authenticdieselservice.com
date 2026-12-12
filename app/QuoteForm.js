'use client'

// The quote form. The fields live in app/page.js; this sends them to the
// backend (authentic-diesel-backend) and shows what went wrong if it fails.
import { useEffect, useRef, useState } from 'react'
import { CLICK_ID_NAMES, getClickIds } from './clickIds'
import { CONTACT_API_URL, SOURCE } from './config'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const FALLBACK_ERROR = "We couldn't send your request. Please call us at (850) 972-9646."

// Longer than the backend's own limit (about 17 seconds), so its answer comes first.
const TIMEOUT_MS = 25000

function fillClickIds(form) {
  const ids = getClickIds()
  for (const name of CLICK_ID_NAMES) form.elements[name].value = ids[name]
}

async function sendForm(form) {
  try {
    const response = await fetch(CONTACT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), source: SOURCE }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const result = await response.json()
    if (response.ok && result.ok) return null
    return { message: result.error?.message || FALLBACK_ERROR, fields: result.error?.fields || {} }
  } catch {
    // The backend is down, blocked the request, or sent something unreadable.
    return { message: FALLBACK_ERROR, fields: {} }
  }
}

export default function QuoteForm({ children, ...props }) {
  const formRef = useRef(null)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => fillClickIds(formRef.current), [])

  // Runs only after the browser has checked the required fields.
  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const button = form.querySelector('button[type="submit"]')
    if (button.disabled) return

    button.disabled = true
    setSending(true)
    setError(null)

    fillClickIds(form)
    const failure = await sendForm(form)
    if (!failure) {
      // A full page load (not next/link or router.push), so that Google Tag Manager
      // starts fresh and counts the thank-you page as a page view of its own.
      // The button stays disabled, so the form can't be sent twice meanwhile.
      window.location.assign(`${basePath}/thank-you/`)
      return
    }

    button.disabled = false
    setSending(false)
    setError(failure)
    form.elements[Object.keys(failure.fields)[0]]?.focus()
  }

  return (
    <form {...props} ref={formRef} onSubmit={handleSubmit}>
      {children}

      {/* Google Ads click IDs, filled in by fillClickIds. */}
      {CLICK_ID_NAMES.map((name) => <input key={name} type="hidden" name={name} />)}

      {/* Honeypot: people never see this field, so only bots fill it in. */}
      <div aria-hidden="true" style={{position: "absolute", left: "-9999px"}}>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div role="status">
        {sending && <p style={{margin: "12px 0 0", fontSize: "15px", fontWeight: "600", textAlign: "center"}}>Sending your request...</p>}
      </div>
      <div role="alert">
        {error && (
          <div style={{margin: "12px 0 0", padding: "12px 14px", background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: "6px", color: "#991B1B", fontSize: "15px", lineHeight: "1.5"}}>
            <p style={{margin: "0", fontWeight: "600"}}>{error.message}</p>
            {Object.entries(error.fields).map(([name, message]) => <p key={name} style={{margin: "4px 0 0"}}>{message}</p>)}
          </div>
        )}
      </div>
    </form>
  )
}
