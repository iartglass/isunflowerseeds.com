import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle, Utensils, Leaf, PackageCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SeriesComparisonTable } from "@/components/series-comparison-table"
import { ConfirmedBuyingTerms } from "@/components/confirmed-buying-terms"
import { ContactForm } from "@/components/contact-form"
import { getPublishedBlogPosts } from "@/lib/blog-posts"
import { SchemaWebPage, SchemaProduct, SchemaFAQ, SchemaBreadcrumb } from "@/components/schema"
import { pageSocial } from "@/lib/seo"

const pageTitle = "361 In-Shell Sunflower Seeds Bulk — Direct FOB Factory"
const pageDescription =
  "Raw sunflower seeds bulk (361 in-shell): general-purpose Bayannur grade, ISO 22000, 16-stage QC. MOQ 1x20ft container, FOB quotes, samples available."

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/products/361-series" },
  ...pageSocial(pageTitle, pageDescription, "/products/361-series"),
}

const relatedPosts = getPublishedBlogPosts().filter((p) => p.relatedSeries?.includes("361-series")).slice(0, 3)

const series361Faqs = [
  {
    question: "How is 361 different from 363 or TQ6?",
    answer:
      "361 is our general-purpose in-shell confectionery grade for value snack roasting, wholesale distribution, and private-label repackaging. 363 is a premium raw elongated grade for branded lines, and Tongqing No.6 is a flagship jumbo cultivar. See the comparison table above for a quick side-by-side.",
  },
  {
    question: "Is 361 Series suitable for private-label packaging?",
    answer:
      "Yes. We offer private-label and custom packaging, and the minimum quantity and lead time are set in the quote. Tell us your packaging format and branding needs in your quote request.",
  },
  {
    question: "Is 361 Series certified organic?",
    answer:
      "No. The seed is not certified organic, and we make no non-GMO or pesticide-free claim. If your market needs test results, say so in your quote request and we will agree which tests are needed.",
  },
  {
    question: "Can I get a sample before placing a bulk order?",
    answer:
      "Yes. Samples are provided, and the buyer pays the shipping cost. Contact our team with your shipping details.",
  },
  {
    question: "How is 361 Series graded?",
    answer:
      "Seed of all our series passes through the same 16-stage grading line, which includes screening, stone removal, color sorting, gravity separation and X-ray inspection. If you need a specific size band, tell us in your quote request.",
  },
  {
    question: "What export documentation do you provide?",
    answer:
      "Each shipment comes with a commercial invoice and a packing list, and sunflower seeds are classified under HS code 1206. If your destination also requires a phytosanitary certificate or a certificate of origin, tell us in your quote request before you order.",
  },
]

export default function Series361Page() {
  return (
    <>
      <SchemaWebPage
        name="361 Series Sunflower Seeds"
        description={pageDescription}
        url="/products/361-series"
      />
      <SchemaProduct
        name="361 Series In-Shell Confectionery Sunflower Seeds"
        alternateName={["361 Sunflower Seeds", "Type 361 Striped Sunflower Seeds"]}
        description={pageDescription}
        url="/products/361-series"
        image="/images/361-1.webp"
        sku="XY-361"
      />
      <SchemaFAQ items={series361Faqs.map((f) => ({ q: f.question, a: f.answer }))} />
      <SchemaBreadcrumb
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "361 Series", url: "/products/361-series" },
        ]}
      />
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[450px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        {/* Plain <img> with a manual srcset: images.unoptimized is set (see next.config.mjs), so
            next/image would serve the 2000px file to mobile visitors too. */}
        <img
          src="/images/361-1.webp"
          srcSet="/images/361-1-mobile.webp 800w, /images/361-1.webp 2000w"
          sizes="100vw"
          width={2000}
          height={1153}
          alt="361 Series striped in-shell confectionery sunflower seeds from XingYi Trading"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">361 Series Raw Sunflower Seeds Bulk</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-7">
            General-purpose in-shell confectionery grade from Bayannur — ISO 22000, 16-stage optical &amp; X-ray QC, MOQ 1×20ft FCL.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base px-6 py-3 h-auto">
              <Link href="/contact?series=361#quote-form">
                Request 361 FOB Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <a
              href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27m%20interested%20in%20bulk%20361%20Series%20in-shell%20sunflower%20seeds%20(FOB).%20Could%20you%20share%20current%20pricing%20and%202kg%20sample%20details%3F"
              target="_blank"
              rel="noopener noreferrer"
              data-cta-pos="product_hero"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1fb857] text-white font-semibold text-base px-6 py-3 transition-colors"
            >
              Chat on WhatsApp (361)
            </a>
          </div>
        </div>
      </section>

      {/* B2B Trust Strip */}
      <div className="bg-gray-900 text-white border-b border-gray-800">
        <div className="container mx-auto px-4 py-3.5">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-base text-gray-200">
            <span>ISO 22000 Certified Plant</span>
            <span>16-Stage Optical + X-Ray QA</span>
            <span>MOQ: 1×20ft FCL (FOB)</span>
            <span>25 kg · 50 lb · FIBC</span>
          </div>
        </div>
      </div>

      {/* Overview */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
                361 Series
              </div>
              <h2 className="text-4xl font-bold mb-6">361 Series Raw Sunflower Seeds Bulk Overview</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Our 361 Series supplies <strong className="font-semibold text-gray-900 dark:text-white">raw sunflower seeds bulk</strong> in the shell (confectionery type only — no hulled kernels), suited to commercial snack roasting, wholesale distribution, and private-label in-shell repackaging.
              </p>
              <p className="text-gray-700 mb-8">
                Processed in Bayannur, Inner Mongolia across 9 production lines (up to 300 tons daily output) under an ISO 22000 food safety system and our full{" "}
                <Link href="/about#capabilities" className="underline decoration-dotted hover:text-amber-600">
                  16-stage grading line
                </Link>
                , 361 Series is quoted FOB in metric tonnes with a minimum order of one 20ft container. You can also{" "}
                <Link href="/compare" className="underline decoration-dotted hover:text-amber-600">
                  compare buying direct vs. trading companies
                </Link>{" "}
                or review our{" "}
                <Link href="/spec-sheet" className="underline decoration-dotted hover:text-amber-600">
                  printable export spec sheet
                </Link>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black">
                  <Link href="/contact#quote-form">
                    Request 361 FOB Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/spec-sheet">
                    Export Spec Sheet
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/product-grading-caliper.jpg"
                alt="361 Series kernel size being measured with a caliper for grading consistency"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              What Sets It Apart
            </div>
            <h2 className="text-4xl font-bold mb-6">What Is 361 Series Best Used For?</h2>
            <p className="text-gray-700 text-lg">
              A general-purpose kernel that performs well across multiple end uses.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Utensils className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Commercial Roasting Grade</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-base">
                Balanced striped in-shell confectionery seed built for high-volume salted, flavored, and unsalted snack roasting lines.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Leaf className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">16-Stage Optical &amp; X-Ray QC</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-base">
                Every 361 container lot passes screening, stone removal, color sorting, gravity separation, and X-ray inspection under ISO 22000.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <PackageCheck className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Export-Ready Packing</h3>
              <p className="text-gray-700 mb-6">
                Packed to your order quantity and destination market requirements after full quality inspection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Buys This Series */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
              Who Buys This Series
            </div>
            <h2 className="text-4xl font-bold mb-6">Why Choose 361 Series for Volume Orders?</h2>
            <p className="text-gray-700 text-lg">
              361 Series is our general-purpose grade for volume orders.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Private-Label Repackagers</h3>
              <p className="text-gray-700 text-sm">
                Snack brands and repackagers who need a general-purpose seed for their own branded bags.
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Regional Distributors</h3>
              <p className="text-gray-700 text-sm">
                Wholesale traders bundling 361 Series alongside other bulk snack ingredients for redistribution
                across their market.
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">First-Time China Buyers</h3>
              <p className="text-gray-700 text-sm">
                Importers testing a new supplier relationship before committing to larger volumes or our
                premium series.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Series Comparison */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">How Does 361 Series Compare to 363 and TQ6?</h2>
            <p className="text-gray-700">
              Compare 361 across our{" "}
              <Link href="/products" className="underline decoration-dotted hover:text-amber-600">
                sunflower seeds wholesale catalog
              </Link>
              , including{" "}
              <Link href="/products/363-series" className="underline decoration-dotted hover:text-amber-600">
                363 striped sunflower seeds bulk
              </Link>{" "}
              and{" "}
              <Link href="/products/tq6-series" className="underline decoration-dotted hover:text-amber-600">
                Tongqing No.6 (TQ6)
              </Link>
              .
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <SeriesComparisonTable />
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-base text-gray-700">
              <Link href="/spec-sheet" className="font-semibold text-amber-700 underline hover:text-amber-600">
                Export Spec Sheet (PDF)
              </Link>
              <span className="text-gray-400">·</span>
              <Link href="/compare" className="font-semibold text-amber-700 underline hover:text-amber-600">
                Compare Direct Supply vs. Traders
              </Link>
              <span className="text-gray-400">·</span>
              <Link href="/contact#quote-form" className="font-semibold text-amber-700 underline hover:text-amber-600">
                Request 361 Samples &amp; Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specification note */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-8 md:p-10 text-center">
            <h3 className="text-2xl font-bold mb-4">Need Size Grade, Moisture, or Packaging Specs?</h3>
            <p className="text-gray-700 text-lg mb-6">
              Size grading, moisture content, purity percentage, and packaging options vary by order — contact our team for current pricing and availability for the 361 Series.
            </p>
            <ul className="space-y-3 text-left max-w-md mx-auto mb-6">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Raw in-shell confection sunflower seed (general-purpose 361 grade)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-700">ISO 22000 certified, 16-stage grading &amp; X-ray inspection</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-700">25 kg woven bag, 50 lb bag, FIBC jumbo bag, or custom private label</span>
              </li>
            </ul>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black font-semibold">
                <Link href="/contact#quote-form">Request 361 FOB Quote</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/spec-sheet">View Export Spec Sheet</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed Export & Buying Terms */}
      <ConfirmedBuyingTerms seriesName="361 Series" />

      {/* FAQ */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">361 Series FAQ</h2>
            <Accordion type="single" collapsible className="bg-white dark:bg-gray-900 rounded-2xl px-6 md:px-8">
              {series361Faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="border-gray-200 dark:border-gray-700">
                  <AccordionTrigger className="text-left font-bold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-700 leading-relaxed">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Related Reading */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">361 Series in Our Blog</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="bg-gray-50 dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
                  >
                    <span className="text-xs font-medium text-amber-600">{post.category}</span>
                    <h3 className="font-semibold text-sm mt-1 text-gray-900">{post.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* How to Order */}
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">How Do You Order 361 Series?</h2>
            <p className="text-gray-700 dark:text-gray-300">
              New to sourcing from China? Here's exactly what to expect.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {seriesOrderSteps.map((step, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 p-6 rounded-2xl">
                <div className="bg-amber-500 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold mb-4">
                  {index + 1}
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA & Inline Quote Section */}
      <section id="series-361-quote" className="py-16 md:py-20 bg-gray-900 text-white scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="inline-block px-4 py-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-base font-semibold mb-4">
                361 Series Direct Factory Quote
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Request 361 Series FOB Pricing or 2 kg Sample
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 leading-relaxed">
                Share your target container count, bag format, and destination port for a written FOB quote in metric tonnes from our Bayannur plant.
              </p>
              <ul className="space-y-3 text-base text-gray-200 mb-8">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>361 in-shell confectionery grade only · MOQ 1×20ft FCL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>ISO 22000 certified · 9 lines · up to 300 tons/day · 16-stage QC</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>25 kg, 50 lb, or FIBC bags · HS 1206 · 2 kg sample (buyer pays freight)</span>
                </li>
              </ul>
              <div className="flex flex-col gap-3">
                <a
                  href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27d%20like%20an%20FOB%20container%20quote%20and%202kg%20sample%20details%20for%20361%20Series%20in-shell%20sunflower%20seeds."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-pos="series_361_bottom_cta"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base transition-colors"
                >
                  Chat on WhatsApp (361 Series)
                  <ArrowRight className="h-4 w-4" />
                </a>
                <div className="flex flex-wrap gap-3">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent text-white border-white/60 hover:bg-white/10 font-semibold text-base px-5 py-3 h-auto"
                  >
                    <Link href="/spec-sheet">Export Spec Sheet (PDF)</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent text-white border-white/60 hover:bg-white/10 font-semibold text-base px-5 py-3 h-auto"
                  >
                    <Link href="/products">All Wholesale Grades</Link>
                  </Button>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 text-gray-900 dark:text-white">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

const seriesOrderSteps = [
  {
    title: "Request a Quote",
    description: "Tell us your quantity and destination via the contact form.",
  },
  {
    title: "Review Samples",
    description: "We arrange samples so you can verify quality before committing to volume.",
  },
  {
    title: "Confirm Order Terms",
    description: "Agree on specification, packaging, and shipping terms for your order.",
  },
  {
    title: "Production & Shipment",
    description: "Your order is inspected, packed, and shipped to your destination port.",
  },
]
