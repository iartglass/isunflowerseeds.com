import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle, Wheat, ChefHat, ShieldPlus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SeriesComparisonTable } from "@/components/series-comparison-table"
import { ConfirmedBuyingTerms } from "@/components/confirmed-buying-terms"
import { ContactForm } from "@/components/contact-form"
import { getPublishedBlogPosts } from "@/lib/blog-posts"
import { SchemaWebPage, SchemaProduct, SchemaFAQ, SchemaBreadcrumb } from "@/components/schema"
import { pageSocial } from "@/lib/seo"

const pageTitle = "Tongqing No.6 (TQ6) Sunflower Seeds Bulk"
const pageDescription =
  "Tongqing No.6 (TQ6) large-kernel in-shell sunflower seeds from Bayannur, Inner Mongolia. 16-stage grading, ISO 22000, MOQ one 40HQ container (~22 MT), FOB quotes."

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/products/tq6-series" },
  ...pageSocial(pageTitle, pageDescription, "/products/tq6-series"),
}

const relatedPosts = getPublishedBlogPosts().filter((p) => p.relatedSeries?.includes("tq6-series")).slice(0, 3)

const tq6Faqs = [
  {
    question: 'What does "Tongqing No.6" mean?',
    answer:
      "It's the name of the specific cultivar — a large-kernel sunflower variety grown in Inner Mongolia, distinct from the general 361/363 grade codes common across Chinese exporters.",
  },
  {
    question: "How does TQ6 differ from 361 and 363?",
    answer:
      "361 and 363 are general grade codes used industry-wide; TQ6 is a specific named cultivar with a larger kernel. See the comparison table above for a side-by-side.",
  },
  {
    question: "Is TQ6 available in the same bulk volumes as 361/363?",
    answer: "Our minimum order is one 40HQ container (~22 MT) for every series. Share your target volume and timeline in your quote request.",
  },
  {
    question: "Is TQ6 certified organic?",
    answer:
      "No. The seed is not certified organic, and we make no non-GMO or pesticide-free claim. If your market needs test results, say so in your quote request and we will agree which tests are needed.",
  },
  {
    question: "How is TQ6 graded?",
    answer:
      "Seed of all our series passes through the same 16-stage grading line, which includes screening, stone removal, color sorting, gravity separation and X-ray inspection. If you need a specific size band, tell us in your quote request.",
  },
  {
    question: "What export documentation do you provide?",
    answer:
      "Each shipment comes with a commercial invoice and a packing list, and sunflower seeds are classified under HS code 1206. If your destination also requires a phytosanitary certificate or a certificate of origin, tell us in your quote request before you order.",
  },
]

export default function SeriesTQ6Page() {
  return (
    <>
      <SchemaWebPage
        name="Tongqing No.6 (TQ6) Sunflower Seeds"
        description={pageDescription}
        url="/products/tq6-series"
      />
      <SchemaProduct
        name="Tongqing No.6 (TQ6) Large-Kernel In-Shell Sunflower Seeds"
        alternateName={["TQ6 Sunflower Seeds", "Tongqing 6 Sunflower Seeds", "通庆6号葵花籽"]}
        description={pageDescription}
        url="/products/tq6-series"
        image="/images/tq6-seeds-closeup.jpg"
        sku="XY-TQ6"
      />
      <SchemaFAQ items={tq6Faqs.map((f) => ({ q: f.question, a: f.answer }))} />
      <SchemaBreadcrumb
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "Tongqing No.6 (TQ6) Series", url: "/products/tq6-series" },
        ]}
      />
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[450px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/images/tq6-seeds-closeup.jpg"
          alt="Tongqing No.6 (TQ6) large-kernel sunflower seeds, close-up"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Tongqing No.6 (TQ6) Jumbo Series</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-7">
            Flagship jumbo in-shell confectionery cultivar from Bayannur — ISO 22000, 16-stage optical &amp; X-ray QC, MOQ 1×40HQ FCL.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base px-6 py-3 h-auto">
              <Link href="/contact?series=tq6#quote-form">
                Request TQ6 FOB Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <a
              href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27m%20interested%20in%20bulk%20TQ6%20(Tongqing%20No.6)%20in-shell%20sunflower%20seeds%20(FOB).%20Could%20you%20share%20current%20pricing%20and%202kg%20sample%20details%3F"
              target="_blank"
              rel="noopener noreferrer"
              data-cta-pos="product_hero"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1fb857] text-white font-semibold text-base px-6 py-3 transition-colors"
            >
              Chat on WhatsApp (TQ6)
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
            <span>MOQ: 1×40HQ FCL (FOB)</span>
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
                TQ6 Series
              </div>
              <h2 className="text-4xl font-bold mb-6">How Is TQ6 Series Sourced and Processed?</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Tongqing No.6 is a named large-kernel cultivar of in-shell confection sunflower seed, sourced from Inner Mongolia.
              </p>
              <p className="text-gray-700 mb-8">
                Processed through our full{" "}
                <Link href="/about#capabilities" className="underline decoration-dotted hover:text-amber-600">
                  16-stage grading line
                </Link>{" "}
                before packing.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base">
                  <Link href="/contact?series=tq6#quote-form">
                    Request TQ6 FOB Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="text-base">
                  <Link href="/spec-sheet">Export Spec Sheet</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/process-06-color-sorting.webp"
                alt="Color sorting equipment on the sunflower seed processing line"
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
              Why TQ6
            </div>
            <h2 className="text-4xl font-bold mb-6">What Makes TQ6 a Distinct, Large-Kernel Cultivar?</h2>
            <p className="text-gray-700 text-lg">
              Grown specifically in Inner Mongolia's sunflower-growing region.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Wheat className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Regional Cultivar</h3>
              <p className="text-gray-700 mb-6">
                Tongqing No.6 is grown and processed in Inner Mongolia, offering a distinct kernel profile from
                our general-purpose series.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <ChefHat className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Jumbo Snack Positioning</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-base">
                Extra-jumbo in-shell confectionery cultivar built for premium specialty nut boutiques, Ramadan gift packs, and flagship stand-up pouches.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <ShieldPlus className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">16-Stage Optical &amp; X-Ray QC</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-base">
                Every TQ6 container lot passes screening, stone removal, color sorting, gravity separation, and X-ray inspection under ISO 22000.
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
            <h2 className="text-4xl font-bold mb-6">Why Choose TQ6 Series for a Differentiated Product Line?</h2>
            <p className="text-gray-700 text-lg">
              TQ6 is the series buyers reach for when they want something distinct from the standard 361/363
              grades.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Specialty Snack Brands</h3>
              <p className="text-gray-700 text-sm">
                Brands wanting a named, distinct cultivar story to differentiate their product from
                commodity-grade competitors.
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Marketplace Comparison Shoppers</h3>
              <p className="text-gray-700 text-sm">
                Buyers comparing suppliers who specifically searched for Tongqing No.6 — this series is less
                commonly documented online than 361/363.
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Large-Kernel Preference Buyers</h3>
              <p className="text-gray-700 text-sm">
                Buyers whose end product or market prefers a larger, more distinctive kernel appearance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Series Comparison */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">How Does TQ6 Series Compare to 361 and 363?</h2>
            <p className="text-gray-700">
              A quick reference against our{" "}
              <Link href="/products/361-series" className="underline decoration-dotted hover:text-amber-600">
                361 Series
              </Link>{" "}
              and{" "}
              <Link href="/products/363-series" className="underline decoration-dotted hover:text-amber-600">
                363 Series
              </Link>
              .
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <SeriesComparisonTable />
          </div>
        </div>
      </section>

      {/* Specification note */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-8 md:p-10 text-center">
            <h3 className="text-2xl font-bold mb-4">Need Size Grade, Moisture, or Packaging Specs?</h3>
            <p className="text-gray-700 text-lg mb-6">
              Size grading, moisture content, purity percentage, and packaging options vary by order — contact our team for current pricing and availability for the TQ6 Series.
            </p>
            <ul className="space-y-3 text-left max-w-md mx-auto">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Named large-kernel cultivar</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Processed in Bayannur, Inner Mongolia</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Bulk and custom packaging available on request</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Confirmed Export & Buying Terms */}
      <ConfirmedBuyingTerms seriesName="Tongqing No.6 (TQ6) Series" />

      {/* FAQ */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">TQ6 Series FAQ</h2>
            <Accordion type="single" collapsible className="bg-white dark:bg-gray-900 rounded-2xl px-6 md:px-8">
              {tq6Faqs.map((faq, index) => (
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
              <h2 className="text-2xl font-bold mb-6 text-center">TQ6 Series in Our Blog</h2>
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
            <h2 className="text-2xl md:text-3xl font-bold mb-3">How Do You Order TQ6 Series?</h2>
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
      <section id="series-tq6-quote" className="py-16 md:py-20 bg-gray-900 text-white scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="inline-block px-4 py-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-base font-semibold mb-4">
                TQ6 Series Direct Factory Quote
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Request TQ6 Jumbo FOB Pricing or 2 kg Sample
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 leading-relaxed">
                Share your target container quantity, bag format, and destination port for a written FOB quote in metric tonnes from our Bayannur plant.
              </p>
              <ul className="space-y-3 text-base text-gray-200 mb-8">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Named Tongqing No.6 large-kernel in-shell cultivar · MOQ 1×40HQ FCL</span>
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
                  href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27d%20like%20an%20FOB%20container%20quote%20and%202kg%20sample%20details%20for%20Tongqing%20No.6%20(TQ6)%20in-shell%20sunflower%20seeds."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-pos="series_tq6_bottom_cta"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base transition-colors"
                >
                  Chat on WhatsApp (TQ6 Series)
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
