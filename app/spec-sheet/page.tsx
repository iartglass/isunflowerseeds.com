import Link from "next/link"
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PrintSpecButton } from "@/components/print-spec-button"
import { SeriesComparisonTable } from "@/components/series-comparison-table"
import { ContactForm } from "@/components/contact-form"
import { SchemaBreadcrumb, SchemaWebPage } from "@/components/schema"
import { pageSocial } from "@/lib/seo"

const pageTitle = "B2B Sunflower Seed Export Spec Sheet (PDF)"
const pageDescription =
  "Printable B2B export spec sheet for XingYi Trading: 361, 363 & TQ6 in-shell sunflower seeds, 16-stage QC, ISO 22000, 1x40HQ MOQ and FOB terms."

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/spec-sheet" },
  ...pageSocial(pageTitle, pageDescription, "/spec-sheet"),
}

const confirmedFacts = [
  ["Legal Entity", "Inner Mongolia XingYi Trading Co., Ltd (XingYi Trading)"],
  ["Facility Location", "Linhe First Farm, Linhe District, Bayannur City, Inner Mongolia, China"],
  ["Operating Since", "2014"],
  ["Production Capacity", "9 production lines, up to 300 tons daily output"],
  ["Product Scope", "In-shell confectionery (striped, non-oil-type) sunflower seeds only: 361, 363, and Tongqing No.6 (TQ6). No hulled kernels or pumpkin seeds."],
  ["Quality & Grading", "16-stage grading line: screening, stone removal, color sorting, gravity separation, and X-ray inspection"],
  ["Food Safety Certification", "ISO 22000 certified (not certified organic; no non-GMO or pesticide-free claims)"],
  ["Minimum Order Quantity", "One 40HQ container (FCL, ~22 MT)"],
  ["Standard Packaging", "25 kg woven bag, 50 lb bag, or FIBC (jumbo bag). Private-label and custom packaging available (minimum quantity and lead time set in quote)"],
  ["Quote Basis & Incoterm", "FOB, quoted in metric tonnes with bag weight and exact bags per container written out"],
  ["Payment Terms", "T/T for most orders; L/C can be discussed for larger orders"],
  ["Standard Export Documents", "Commercial invoice and packing list (HS code 1206). Mention destination-specific certificates before ordering"],
  ["Samples & Factory Visits", "Samples provided (buyer pays shipping cost). In-person factory visits in Bayannur welcome"],
  ["Inspection & Freight", "We cooperate with the buyer's third-party inspection company before shipment and work with the buyer's chosen freight forwarder"],
]

const rfqChecklist = [
  "Target series: 361 Series, 363 Series, or Tongqing No.6 (TQ6), plus intended end use",
  "Order quantity: number of 40HQ containers (or sample request first)",
  "Packaging format: 25 kg woven bag, 50 lb bag, FIBC jumbo bag, or custom/private-label specs",
  "Destination country and port (plus any destination-specific customs certificates required)",
  "Preferred payment method (T/T or L/C discussion for larger orders) and pre-shipment inspection plan",
  "Courier account / delivery address if requesting physical samples before booking",
]

export default function SpecSheetPage() {
  return (
    <>
      <SchemaWebPage name={pageTitle} description={pageDescription} url="/spec-sheet" />
      <SchemaBreadcrumb
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "Export Spec Sheet", url: "/spec-sheet" },
        ]}
      />
      <div className="min-h-screen bg-white dark:bg-gray-900 py-10 md:py-16 print:py-0">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Top Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 mb-8 border-b border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-base font-semibold text-amber-700 dark:text-amber-400 mb-1">
                Printable Supplier &amp; Export Reference
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                XingYi Trading — Bulk Sunflower Seed Export Spec Sheet
              </h1>
              <p className="text-base text-gray-700 dark:text-gray-300 mt-2">
                Share this summary internally with your procurement or QA team, or save it as a PDF.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0 print:hidden">
              <PrintSpecButton />
              <Button asChild variant="outline" className="text-base h-auto py-3 px-5">
                <Link href="/contact#quote-form">
                  Request FOB Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* 1. Confirmed Company & Export Terms */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              1. Supplier Profile &amp; Confirmed Export Terms
            </h2>
            <div className="rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {confirmedFacts.map(([label, val], idx) => (
                    <tr
                      key={label}
                      className={
                        idx % 2 === 0
                          ? "bg-gray-50 dark:bg-gray-800/70 border-b border-gray-200 dark:border-gray-700"
                          : "bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700"
                      }
                    >
                      <th className="py-3.5 px-4 font-semibold text-base text-gray-900 dark:text-white w-1/3 align-top">
                        {label}
                      </th>
                      <td className="py-3.5 px-4 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Product Series Comparison */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              2. In-Shell Confectionery Series Comparison (361 / 363 / TQ6)
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
              Lot-specific size count per 50 g and moisture targets are confirmed on your written FOB quotation based on the current harvest lot and your target market.
            </p>
            <SeriesComparisonTable />
          </section>

          {/* 3. Pre-RFQ Checklist */}
          <section className="mb-12 bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              3. Pre-RFQ Checklist for Fast FOB Quotation
            </h2>
            <ul className="space-y-3">
              {rfqChecklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Direct Factory Contact */}
          <section className="bg-gray-900 text-white rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-4">Direct Sales &amp; Sample Contact</h2>
            <div className="grid sm:grid-cols-3 gap-6 text-base">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-400 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Factory Address</p>
                  <p className="text-gray-300">Linhe First Farm, Linhe District, Bayannur City, Inner Mongolia, China</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-amber-400 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Phone / WhatsApp</p>
                  <a href="https://wa.me/8618653369950" className="text-amber-400 hover:underline">
                    +86 186 5336 9950
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-amber-400 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Email (James Feng)</p>
                  <a href="mailto:james@isunflowerseeds.com" className="text-amber-400 hover:underline">
                    james@isunflowerseeds.com
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Online FOB Quote & Sample Request (Hidden When Printing PDF) */}
          <section
            id="spec-sheet-quote"
            className="mt-12 bg-gray-900 text-white rounded-2xl p-6 sm:p-8 lg:p-10 print:hidden"
          >
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <div className="inline-block px-4 py-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-base font-semibold mb-4">
                  Direct Bayannur Export Desk
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Request Your Written FOB Quote or 2 kg Sample
                </h2>
                <p className="text-gray-200 text-base leading-relaxed mb-6">
                  Ready to price a 40HQ FCL shipment or verify a lot sample? Submit your target series and port here, or message our export team directly on WhatsApp.
                </p>
                <ul className="space-y-3 text-base text-gray-200 mb-7">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                    <span>361, 363 &amp; TQ6 in-shell only · MOQ 1×40HQ FCL (FOB metric tonnes)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                    <span>ISO 22000 · 9 lines · up to 300 tons/day · 16-stage QC</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                    <span>25 kg / 50 lb / FIBC · HS 1206 docs · 2 kg sample (buyer pays freight)</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%20reviewed%20your%20Export%20Spec%20Sheet%20and%20would%20like%20an%20FOB%20container%20quote."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-pos="spec_sheet_bottom_cta"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base w-full sm:w-auto transition-colors"
                >
                  Chat on WhatsApp (+86 186 5336 9950)
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="lg:col-span-7 text-gray-900 dark:text-white">
                <ContactForm />
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
