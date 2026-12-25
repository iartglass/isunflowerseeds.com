"use client"

import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import { ArrowRight, Loader2, CheckCircle2, AlertCircle, ChevronDown, ChevronUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { trackEvent } from "@/components/analytics-events"

type Status = "idle" | "submitting" | "success" | "error"
type InquiryMode = "fob_quote" | "sample"

const inputClass =
  "w-full px-4 py-3 text-base bg-white dark:bg-gray-900 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder:text-gray-400"

const labelClass = "block text-base font-medium text-gray-800 dark:text-gray-200 mb-2"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [mode, setMode] = useState<InquiryMode>("fob_quote")
  const [selectedSeries, setSelectedSeries] = useState<string>("")
  const [showOptional, setShowOptional] = useState<boolean>(false)
  const startedRef = useRef(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const params = new URLSearchParams(window.location.search)
    const series = (params.get("series") || "").toLowerCase()
    const intent = (params.get("intent") || "").toLowerCase()
    if (series === "361" || series === "363" || series === "tq6") {
      setSelectedSeries(series)
    }
    if (intent === "sample") {
      setMode("sample")
    }
  }, [])

  function handleFirstFocus() {
    if (!startedRef.current) {
      startedRef.current = true
      trackEvent("form_start", {
        page_path: window.location.pathname,
        inquiry_type: mode,
        cta_position: "contact_form",
      })
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("submitting")

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "")
    formData.append("inquiry_type", mode === "sample" ? "2 kg Golden Sample Request" : "FOB Container Quote")
    formData.append(
      "subject",
      mode === "sample"
        ? "New 2 kg Sample Request — XingYi Trading Website"
        : "New FOB Quote Request — XingYi Trading Website",
    )

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })
      const result = await res.json()

      if (result.success) {
        setStatus("success")
        trackEvent("generate_lead", {
          page_path: window.location.pathname,
          inquiry_type: mode,
          cta_position: "contact_form",
        })
        form.reset()
        startedRef.current = false
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-gray-50 dark:bg-gray-800 p-8 sm:p-10 rounded-2xl shadow-sm text-center border border-gray-200 dark:border-gray-700"
      >
        <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          {mode === "sample" ? "Sample Request Received" : "FOB Quote Request Sent"}
        </h3>
        <p className="text-base text-gray-700 dark:text-gray-300 mb-6">
          Thanks for reaching out — our Bayannur export desk will reply shortly with FOB pricing in metric tonnes and 2 kg golden sample details.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setStatus("idle")}
          className="text-base"
        >
          Send Another Inquiry
        </Button>
      </div>
    )
  }

  return (
    <form
      method="POST"
      action="https://api.web3forms.com/submit"
      onSubmit={handleSubmit}
      onFocus={handleFirstFocus}
      className="bg-gray-50 dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700"
    >
      {/* Quick Mode Switch: FOB Container Quote vs 2 kg Golden Sample */}
      <div className="grid grid-cols-2 gap-2 p-1.5 bg-gray-200/80 dark:bg-gray-900 rounded-xl mb-6">
        <button
          type="button"
          onClick={() => setMode("fob_quote")}
          className={`py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
            mode === "fob_quote"
              ? "bg-amber-500 text-black shadow-sm"
              : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          FOB Container Quote
        </button>
        <button
          type="button"
          onClick={() => setMode("sample")}
          className={`py-2.5 px-3 rounded-lg text-base font-semibold transition-colors ${
            mode === "sample"
              ? "bg-amber-500 text-black shadow-sm"
              : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          Request 2 kg Sample
        </button>
      </div>

      {/* Essential 4 Fields — Fast Completion */}
      <div className="grid sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            required
            className={inputClass}
            placeholder="John Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Business Email <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            required
            className={inputClass}
            placeholder="buyer@company.com"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label htmlFor="product" className={labelClass}>
            In-Shell Series
          </label>
          <select
            id="product"
            name="product"
            className={inputClass}
            value={selectedSeries}
            onChange={(e) => setSelectedSeries(e.target.value)}
          >
            <option value="">Not sure yet — recommend a grade</option>
            <option value="361">361 Series (Value Confectionery)</option>
            <option value="363">363 Series (Premium Raw Export)</option>
            <option value="tq6">Tongqing No.6 (TQ6 Jumbo)</option>
          </select>
        </div>
        <div>
          <label htmlFor="country" className={labelClass}>
            Destination Port / Country
          </label>
          <input
            type="text"
            id="country"
            name="country"
            autoComplete="country-name"
            className={inputClass}
            placeholder={mode === "sample" ? "e.g. USA, Dubai, Spain (for courier)" : "e.g. Jebel Ali, Valencia, Los Angeles"}
          />
        </div>
      </div>

      {/* Collapsible Optional Details to Minimize Friction */}
      <div className="mb-5">
        <button
          type="button"
          onClick={() => setShowOptional((v) => !v)}
          className="inline-flex items-center gap-1.5 text-base font-medium text-amber-700 dark:text-amber-400 hover:underline"
        >
          {showOptional ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {showOptional ? "Hide optional order details" : "Add company, bag format, quantity or notes (optional)"}
        </button>
      </div>

      {showOptional && (
        <div className="space-y-5 mb-6 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="company" className={labelClass}>
                Company Name
              </label>
              <input
                type="text"
                id="company"
                name="company"
                autoComplete="organization"
                className={inputClass}
                placeholder="Your Company Ltd."
              />
            </div>
            <div>
              <label htmlFor="packaging" className={labelClass}>
                Packaging Format
              </label>
              <select id="packaging" name="packaging" className={inputClass} defaultValue="">
                <option value="">Select bag format</option>
                <option value="25kg-woven">25 kg Export Bag</option>
                <option value="50lb-bag">50 lb Bag (North America)</option>
                <option value="fibc-jumbo">FIBC Bulk Tote</option>
                <option value="private-label">Private Label / Custom</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="quantity" className={labelClass}>
              Target Quantity (MOQ: 1×40HQ FCL)
            </label>
            <input
              type="text"
              id="quantity"
              name="quantity"
              className={inputClass}
              placeholder="e.g. 1 × 40HQ container, or 2 kg golden sample first"
            />
          </div>
          <div>
            <label htmlFor="message" className={labelClass}>
              Order Details &amp; Questions
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              className={inputClass}
              placeholder="Share target delivery window, sieve preference, or sample shipping address..."
            ></textarea>
          </div>
        </div>
      )}

      {status === "error" && (
        <div role="alert" aria-live="assertive" className="mb-5 flex items-center gap-2 text-red-600 dark:text-red-400 text-base">
          <AlertCircle className="h-5 w-5 shrink-0" />
          Something went wrong sending your message. Please email james@isunflowerseeds.com or message us on WhatsApp.
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base py-3.5 h-auto"
      >
        {status === "submitting" ? (
          <>
            Sending...
            <Loader2 className="ml-2 h-4 w-4 animate-spin" />
          </>
        ) : mode === "sample" ? (
          <>
            Request 2 kg Golden Sample
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        ) : (
          <>
            Request FOB Container Quote
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>

      <p className="mt-4 text-center text-base text-gray-600 dark:text-gray-300">
        By sending this form you agree to our{" "}
        <a href="/privacy-policy" className="font-medium text-amber-800 underline dark:text-amber-400">Privacy Policy</a>.
      </p>

      <p className="mt-4 text-center text-base text-gray-600 dark:text-gray-300">
        Need instant pricing?{" "}
        <a
          href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27d%20like%20to%20request%20a%20bulk%20sunflower%20seed%20quote."
          target="_blank"
          rel="noopener noreferrer"
          data-cta-pos="contact_form_footer"
          className="font-semibold text-amber-700 dark:text-amber-400 underline hover:text-amber-600"
        >
          Message us on WhatsApp (+86 186 5336 9950)
        </a>
      </p>
    </form>
  )
}
