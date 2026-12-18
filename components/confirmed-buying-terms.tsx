import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const termsRows = [
  {
    item: "Product Scope",
    detail: "In-shell confectionery (striped, non-oil-type) sunflower seeds only — 361, 363, and Tongqing No.6 (TQ6). No hulled kernels or pumpkin seeds.",
  },
  {
    item: "Origin & Processing",
    detail: "Bayannur, Inner Mongolia, China (operating since 2014). 9 production lines, up to 300 tons daily output, 16-stage grading line (screening, stone removal, color sorting, gravity separation, X-ray).",
  },
  {
    item: "Food Safety Certification",
    detail: "ISO 22000 certified. Not certified organic (no non-GMO or pesticide-free claims).",
  },
  {
    item: "Minimum Order Quantity",
    detail: "One 40HQ container (FCL, ~22 MT).",
  },
  {
    item: "Packaging Formats",
    detail: "25 kg woven bag, 50 lb bag, or FIBC (jumbo bag). Private-label and custom packaging available (minimum quantity and lead time confirmed in the quote).",
  },
  {
    item: "Price Basis & Payment",
    detail: "Quoted FOB in metric tonnes, with bag weight and bags per container written out. T/T for most orders; L/C can be discussed for larger orders.",
  },
  {
    item: "Export Documents",
    detail: "Commercial invoice and packing list with each shipment (HS 1206). Mention any destination-specific certificates before ordering.",
  },
  {
    item: "Samples, Visits & Inspection",
    detail: "Samples provided (buyer pays shipping). Factory visits welcome. We cooperate with the buyer's third-party inspection company and chosen freight forwarder.",
  },
]

export function ConfirmedBuyingTerms({ seriesName }: { seriesName?: string }) {
  return (
    <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-3">
              B2B Ordering Specifications
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
              {seriesName
                ? `${seriesName} Export & Buying Terms`
                : "Bulk Export Terms & Specifications at a Glance"}
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300">
              Confirmed ordering terms for food businesses and bulk importers. Lot-specific size count per 50 g and moisture targets are confirmed in your quote.{" "}
              <Link href="/spec-sheet" className="font-semibold text-amber-700 dark:text-amber-400 underline hover:text-amber-600">
                View printable Export Spec Sheet (PDF)
              </Link>
              .
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800">
                  <TableHead className="font-bold text-gray-900 dark:text-white w-1/3">Term</TableHead>
                  <TableHead className="font-bold text-gray-900 dark:text-white">Confirmed Specification</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {termsRows.map((row) => (
                  <TableRow key={row.item} className="align-top">
                    <TableCell className="font-semibold text-gray-900 dark:text-white">{row.item}</TableCell>
                    <TableCell className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
                      {row.detail}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-8 bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-3 text-gray-900 dark:text-white">
              Essential Buyer Guides Before Requesting a Quote
            </h3>
            <div className="flex flex-wrap gap-3 text-base">
              <Link
                href="/blog/striped-in-shell-sunflower-seeds-bulk-buying-guide"
                className="underline decoration-dotted text-amber-700 hover:text-amber-600"
              >
                Striped In-Shell Bulk Buying Guide
              </Link>
              <span className="text-gray-400">·</span>
              <Link
                href="/blog/361-vs-363-vs-tongqing-no6-comparison"
                className="underline decoration-dotted text-amber-700 hover:text-amber-600"
              >
                361 vs 363 vs TQ6 Grade Comparison
              </Link>
              <span className="text-gray-400">·</span>
              <Link
                href="/blog/sunflower-seed-moq-explained"
                className="underline decoration-dotted text-amber-700 hover:text-amber-600"
              >
                MOQ &amp; 40HQ Container Guide
              </Link>
              <span className="text-gray-400">·</span>
              <Link
                href="/blog/fob-pricing-sunflower-seeds"
                className="underline decoration-dotted text-amber-700 hover:text-amber-600"
              >
                FOB Pricing Guide
              </Link>
              <span className="text-gray-400">·</span>
              <Link
                href="/blog/sunflower-seed-hs-codes-export-documentation"
                className="underline decoration-dotted text-amber-700 hover:text-amber-600"
              >
                HS Code 1206 &amp; Export Documents
              </Link>
              <span className="text-gray-400">·</span>
              <Link
                href="/blog/sunflower-seed-moisture-content-purity-standards"
                className="underline decoration-dotted text-amber-700 hover:text-amber-600"
              >
                Moisture &amp; Purity Standards
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
