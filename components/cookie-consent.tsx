"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

const STORAGE_KEY = "xy-consent"
const OPEN_EVENT = "open-cookie-settings"

// Visitors in the EEA, the UK and Switzerland are asked before Google Analytics sets cookies
// (the matching consent defaults sit next to the GA4 config). The time zone only decides who
// sees the bar unprompted; everyone can open it from "Cookie Settings" in the footer.
function inEurope() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""
    return /^(Europe|Arctic)\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$|^Asia\/(Nicosia|Famagusta)$/.test(tz)
  } catch {
    return true
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(STORAGE_KEY)
    } catch {}
    if (!stored && inEurope()) setOpen(true)
    const show = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, show)
    return () => window.removeEventListener(OPEN_EVENT, show)
  }, [])

  function choose(value: "granted" | "denied") {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {}
    const w = window as unknown as { gtag?: (...args: unknown[]) => void }
    if (typeof w.gtag === "function") w.gtag("consent", "update", { analytics_storage: value })
    setOpen(false)
  }

  if (!open) return null
  return (
    <div
      role="region"
      aria-label="Cookie choice"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-300 bg-white text-gray-900 shadow-lg dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 print:hidden"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <p className="flex-1 basis-60 text-base">
          We use analytics cookies to see how visitors use this site.{" "}
          <Link href="/privacy-policy#cookies" className="underline underline-offset-2">Privacy Policy</Link>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose("granted")} className="min-h-[44px] rounded-lg bg-amber-500 px-5 text-base font-semibold !text-black hover:bg-amber-600">Accept</button>
          <button type="button" onClick={() => choose("denied")} className="min-h-[44px] rounded-lg border border-gray-500 px-5 text-base font-semibold hover:bg-gray-100 dark:hover:bg-gray-800">Decline</button>
        </div>
      </div>
    </div>
  )
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie Settings
    </button>
  )
}
