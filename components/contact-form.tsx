"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { ArrowRight, Loader2, CheckCircle2, AlertCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { trackEvent } from "@/components/analytics-events"

type Status = "idle" | "submitting" | "success" | "error"

const inputClass =
  "w-full px-4 py-3 text-base bg-white dark:bg-gray-900 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder:text-gray-400"

const labelClass = "block text-base font-medium text-gray-800 dark:text-gray-200 mb-2"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("submitting")

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "")
    formData.append("subject", "New Quote Request — XingYi Trading Website")

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })
      const result = await res.json()

      if (result.success) {
        setStatus("success")
        trackEvent("generate_lead", { page_path: window.location.pathname })
        form.reset()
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
        className="bg-gray-50 dark:bg-gray-800 p-8 sm:p-10 rounded-2xl shadow-sm text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Quote Request Sent</h3>
        <p className="text-base text-gray-700 dark:text-gray-300 mb-6">
          Thanks for reaching out — our team will follow up with FOB pricing in metric tonnes and sample details shortly.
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
      className="bg-gray-50 dark:bg-gray-800 p-6 sm:p-10 rounded-2xl shadow-sm"
    >
      <div className="grid md:grid-cols-2 gap-6 mb-6">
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
      </div>
      <div className="grid md:grid-cols-2 gap-6 mb-6">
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
        <div>
          <label htmlFor="country" className={labelClass}>
            Destination Country / Port
          </label>
          <input
            type="text"
            id="country"
            name="country"
            autoComplete="country-name"
            className={inputClass}
            placeholder="e.g. UAE (Jebel Ali), USA"
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="product" className={labelClass}>
            Product / Series
          </label>
          <select id="product" name="product" className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a series
            </option>
            <option value="361">361 Series (General-Purpose)</option>
            <option value="363">363 Series (Premium Raw)</option>
            <option value="tq6">Tongqing No.6 (TQ6 Large-Kernel)</option>
            <option value="not-sure">Not sure yet — recommend a grade</option>
          </select>
        </div>
        <div>
          <label htmlFor="packaging" className={labelClass}>
            Packaging Format
          </label>
          <select id="packaging" name="packaging" className={inputClass} defaultValue="">
            <option value="" disabled>
              Select bag format
            </option>
            <option value="25kg-woven">25 kg Woven Bag</option>
            <option value="50lb-bag">50 lb Bag</option>
            <option value="fibc-jumbo">FIBC (Jumbo Bag)</option>
            <option value="private-label">Private Label / Custom Packaging</option>
          </select>
        </div>
      </div>
      <div className="mb-6">
        <label htmlFor="quantity" className={labelClass}>
          Order Quantity (MOQ: One 20ft Container)
        </label>
        <input
          type="text"
          id="quantity"
          name="quantity"
          className={inputClass}
          placeholder="e.g. 1 × 20ft container, or sample request first"
        />
      </div>
      <div className="mb-6">
        <label htmlFor="message" className={labelClass}>
          Order Details &amp; Questions
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={inputClass}
          placeholder="Share your target delivery window, payment preference (T/T or L/C), or sample shipping details..."
        ></textarea>
      </div>

      {status === "error" && (
        <div role="alert" aria-live="assertive" className="mb-6 flex items-center gap-2 text-red-600 dark:text-red-400 text-base">
          <AlertCircle className="h-5 w-5 shrink-0" />
          Something went wrong sending your message. Please try again, email james@isunflowerseeds.com, or message us on WhatsApp.
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base py-3 h-auto"
      >
        {status === "submitting" ? (
          <>
            Sending...
            <Loader2 className="ml-2 h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Request FOB Quote
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>

      <p className="mt-4 text-center text-base text-gray-600 dark:text-gray-300">
        Prefer a faster reply?{" "}
        <a
          href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27d%20like%20to%20request%20a%20bulk%20sunflower%20seed%20quote."
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-amber-700 dark:text-amber-400 underline hover:text-amber-600"
        >
          Message us directly on WhatsApp (+86 186 5336 9950)
        </a>
      </p>
    </form>
  )
}
