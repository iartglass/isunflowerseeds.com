import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle, HeartPulse, Salad, Snowflake } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SeriesComparisonTable } from "@/components/series-comparison-table"
import { ConfirmedBuyingTerms } from "@/components/confirmed-buying-terms"
import { getPublishedBlogPosts } from "@/lib/blog-posts"
import { SchemaWebPage, SchemaProduct, SchemaFAQ, SchemaBreadcrumb } from "@/components/schema"
import { pageSocial } from "@/lib/seo"

const pageTitle = "363 Striped Sunflower Seeds Bulk — Direct FOB Factory"
const pageDescription =
  "Striped sunflower seeds bulk (363 premium raw): in-shell Bayannur grade, ISO 22000, 16-stage QC. MOQ 1x20ft container, FOB quotes for branded lines."

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/products/363-series" },
  ...pageSocial(pageTitle, pageDescription, "/products/363-series"),
}

const relatedPosts = getPublishedBlogPosts().filter((p) => p.relatedSeries?.includes("363-series")).slice(0, 3)

const series363Faqs = [
  {
    question: 'What makes 363 a "premium" grade?',
    answer:
      "363 is our premium raw grade, intended for branded or health-focused products. Seed of all our series passes through the same 16-stage grading line. Tell us your requirements in your quote request.",
  },
  {
    question: "Is 363 Series certified organic?",
    answer:
      "No. The seed is not certified organic, and we make no non-GMO or pesticide-free claim. If your market needs test results, say so in your quote request and we will agree which tests are needed.",
  },
  {
    question: "How should 363 Series be stored after arrival?",
    answer:
      "Keep in airtight containers in a cool, dry location; refrigeration or freezing extends shelf life further if you're holding stock long-term.",
  },
  {
    question: "How is 363 Series graded?",
    answer:
      "Seed of all our series passes through the same 16-stage grading line, which includes screening, stone removal, color sorting, gravity separation and X-ray inspection. If you need a specific size band, tell us in your quote request.",
  },
  {
    question: "What export documentation do you provide?",
    answer:
      "Each shipment comes with a commercial invoice and a packing list, and sunflower seeds are classified under HS code 1206. If your destination also requires a phytosanitary certificate or a certificate of origin, tell us in your quote request before you order.",
  },
]

export default function Series363Page() {
  return (
    <>
      <SchemaWebPage
        name="363 Series Premium Raw Sunflower Seeds"
        description={pageDescription}
        url="/products/363-series"
      />
      <SchemaProduct
        name="363 Series Premium Raw In-Shell Sunflower Seeds"
        alternateName={["363 Sunflower Seeds", "Type 363 Striped Sunflower Seeds"]}
        description={pageDescription}
        url="/products/363-series"
        image="/images/363.jpg"
        sku="XY-363"
      />
      <SchemaFAQ items={series363Faqs.map((f) => ({ q: f.question, a: f.answer }))} />
      <SchemaBreadcrumb
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "363 Series", url: "/products/363-series" },
        ]}
      />
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[450px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/images/363.jpg"
          alt="363 Series premium raw sunflower seeds"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">363 Series Striped Sunflower Seeds Bulk</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-7">
            Premium raw in-shell confectionery grade from Bayannur — ISO 22000, 16-stage optical &amp; X-ray QC, MOQ 1×20ft FCL.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base px-6 py-3 h-auto">
              <Link href="/contact?series=363#quote-form">
                Request 363 FOB Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <a
              href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27m%20interested%20in%20bulk%20363%20Series%20in-shell%20sunflower%20seeds%20(FOB).%20Could%20you%20share%20current%20pricing%20and%202kg%20sample%20details%3F"
              target="_blank"
              rel="noopener noreferrer"
              data-cta-pos="product_hero"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1fb857] text-white font-semibold text-base px-6 py-3 transition-colors"
            >
              Chat on WhatsApp (363)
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
                363 Series
              </div>
              <h2 className="text-4xl font-bold mb-6">363 Series Striped Sunflower Seeds Bulk Overview</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Our 363 Series supplies <strong className="font-semibold text-gray-900">striped sunflower seeds bulk</strong> as a premium raw in-shell confectionery grade, tailored for branded retail snack bags and health-focused food lines.
              </p>
              <p className="text-gray-700 mb-8">
                Graded in Bayannur, Inner Mongolia under an ISO 22000 food safety system through our{" "}
                <Link href="/about#capabilities" className="underline decoration-dotted hover:text-amber-600">
                  16-stage grading line
                </Link>
                {" "}(screening, stone removal, color sorting, gravity separation, and X-ray inspection), 363 Series is quoted FOB in metric tonnes with a minimum order of one 20ft container. Review our{" "}
                <Link href="/spec-sheet" className="underline decoration-dotted hover:text-amber-600">
                  export spec sheet
                </Link>{" "}
                or{" "}
                <Link href="/compare" className="underline decoration-dotted hover:text-amber-600">
                  compare direct factory supply vs. traders
                </Link>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base">
                  <Link href="/contact?series=363#quote-form">
                    Request 363 FOB Quote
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
                src="/images/packaging-worker.jpg"
                alt="363 Series premium raw sunflower seeds being packed for retail and branded orders"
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
              Nutritional Highlights
            </div>
            <h2 className="text-4xl font-bold mb-6">What Is 363 Series' Nutritional Profile?</h2>
            <p className="text-gray-700 text-lg">
              High in antioxidants, plant-based protein, and unsaturated fats.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <HeartPulse className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Heart-Healthy Fats</h3>
              <p className="text-gray-700 mb-6">
                Rich in unsaturated fats, dietary fiber, magnesium, and zinc — plus vitamin E and selenium
                antioxidants.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Salad className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Roaster-Ready In-Shell</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-base">
                Uniformly graded raw in-shell confectionery seed built for commercial dry-roasting, brined salted lines, and seasoned retail pouches.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Snowflake className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Storage Guidance</h3>
              <p className="text-gray-700 mb-6">
                Best kept in airtight containers in cool, dry conditions; refrigerate or freeze for extended
                shelf life.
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
            <h2 className="text-4xl font-bold mb-6">Why Choose 363 Series for Premium Positioning?</h2>
            <p className="text-gray-700 text-lg">
              363 Series is our premium raw grade for buyers whose end product is branded or health-focused.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Branded Snack Manufacturers</h3>
              <p className="text-gray-700 text-sm">
                Brands building a premium or health-focused product line.
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Health-Focused Retail Lines</h3>
              <p className="text-gray-700 text-sm">
                Retailers positioning health-focused snacks.
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Commercial Snack Roasters</h3>
              <p className="text-gray-700 dark:text-gray-300 text-base">
                Roasteries producing national-brand equivalent salted, flavored, and no-salt in-shell snack packs where uniform length and clean striping matter most.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Series Comparison */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">How Does 363 Series Compare to 361 and TQ6?</h2>
            <p className="text-gray-700">
              Compare 363 across our{" "}
              <Link href="/products" className="underline decoration-dotted hover:text-amber-600">
                sunflower seeds wholesale catalog
              </Link>
              , including{" "}
              <Link href="/products/361-series" className="underline decoration-dotted hover:text-amber-600">
                361 raw sunflower seeds bulk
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
                Request 363 Samples &amp; Quote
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
              Size grading, moisture content, purity percentage, and packaging options vary by order — contact our team for current pricing and availability for the 363 Series.
            </p>
            <ul className="space-y-3 text-left max-w-md mx-auto mb-6">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Premium raw striped in-shell confection sunflower seed (363 grade)</span>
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
                <Link href="/contact#quote-form">Request 363 FOB Quote</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/spec-sheet">View Export Spec Sheet</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed Export & Buying Terms */}
      <ConfirmedBuyingTerms seriesName="363 Series" />

      {/* FAQ */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">363 Series FAQ</h2>
            <Accordion type="single" collapsible className="bg-white dark:bg-gray-900 rounded-2xl px-6 md:px-8">
              {series363Faqs.map((faq, index) => (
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
              <h2 className="text-2xl font-bold mb-6 text-center">363 Series in Our Blog</h2>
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
            <h2 className="text-2xl md:text-3xl font-bold mb-3">How Do You Order 363 Series?</h2>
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

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Order 363 Series Sunflower Seeds?</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Contact us today for pricing, samples, and shipping details.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-black font-medium px-8">
              <Link href="/contact#quote-form">
                Request a Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white hover:bg-white/10 font-medium px-8"
            >
              <Link href="/spec-sheet">
                Export Spec Sheet (PDF)
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white hover:bg-white/10 font-medium px-8"
            >
              <Link href="/products">
                All Wholesale Grades
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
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
