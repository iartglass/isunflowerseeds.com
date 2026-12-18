import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SeriesComparisonTable } from "@/components/series-comparison-table"
import { ConfirmedBuyingTerms } from "@/components/confirmed-buying-terms"
import { ContactForm } from "@/components/contact-form"
import { SchemaWebPage, SchemaBreadcrumb, SchemaFAQ, SchemaItemList } from "@/components/schema"
import { pageSocial } from "@/lib/seo"

const pageTitle = "Striped Sunflower Seeds Bulk & Wholesale — 361, 363, TQ6"
const pageDescription =
  "Sunflower seeds wholesale from Bayannur: ISO 22000, 16-stage QC in-shell 361, 363 & TQ6 grades. MOQ 1x40HQ container, FOB quotes in metric tonnes."

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/products" },
  ...pageSocial(pageTitle, pageDescription, "/products"),
}

export default function ProductsPage() {
  return (
    <>
      <SchemaWebPage
        name="Sunflower Seeds Wholesale — 361, 363 & TQ6 In-Shell"
        description={pageDescription}
        url="/products"
      />
      <SchemaBreadcrumb crumbs={[{ name: "Home", url: "/" }, { name: "Products", url: "/products" }]} />
      <SchemaFAQ items={productsFaqs.map((f) => ({ q: f.question, a: f.answer }))} />
      <SchemaItemList
        name="Wholesale Sunflower Seed Products"
        description="361, 363, and Tongqing No.6 (TQ6) sunflower seed series available for bulk export."
        url="/products"
        items={products.map((p, index) => ({ name: p.title, url: p.link, position: index + 1 }))}
      />
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[450px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/images/product-seeds-closeup.webp"
          alt="Premium sunflower seeds from XingYi Trading"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            Striped Sunflower Seeds Bulk &amp; Wholesale (In-Shell)
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl sm:max-w-2xl mb-7">
            Direct from Bayannur, Inner Mongolia: ISO 22000 graded 361, 363, and TQ6 in-shell confectionery seeds — 16-stage optical &amp; X-ray QC, MOQ 1×40HQ FCL.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base px-6 py-3 h-auto">
              <Link href="/contact#quote-form">
                Request FOB Container Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <a
              href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27d%20like%20to%20compare%20FOB%20pricing%20for%20361%2C%20363%2C%20and%20TQ6%20in-shell%20sunflower%20seeds."
              target="_blank"
              rel="noopener noreferrer"
              data-cta-pos="products_hero"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1fb857] text-white font-semibold text-base px-6 py-3 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* B2B Trust Strip */}
      <div className="bg-gray-900 text-white border-b border-gray-800">
        <div className="container mx-auto px-4 py-3.5">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-base text-gray-200">
            <span>ISO 22000 Certified Plant</span>
            <span>9 Lines · 300 Tons/Day</span>
            <span>MOQ: 1×40HQ FCL (FOB)</span>
            <span>25 kg · 50 lb · FIBC</span>
          </div>
        </div>
      </div>

      {/* Products Overview */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-3 md:mb-4">
              What We Offer
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6">
              Wholesale Sunflower Seed Grades for Bulk Export
            </h2>
            <p className="text-base md:text-lg text-gray-700">
              XingYi Trading supplies B2B{" "}
              <strong className="font-semibold text-gray-900">sunflower seeds wholesale</strong>{" "}
              (in-shell confectionery only — no hulled kernels or pumpkin seeds) across 9 production lines in Bayannur. Every container lot passes our ISO 22000{" "}
              <Link href="/about#capabilities" className="underline decoration-dotted hover:text-amber-600">
                16-stage inspection and grading line
              </Link>{" "}
              before packing. Need a downloadable overview? Review our{" "}
              <Link href="/spec-sheet" className="underline decoration-dotted hover:text-amber-600">
                export spec sheet
              </Link>{" "}
              or{" "}
              <Link href="/compare" className="underline decoration-dotted hover:text-amber-600">
                compare direct Bayannur supply vs. traders
              </Link>
              .
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 max-w-6xl mx-auto">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{product.title}</h3>
                  <p className="text-gray-700 mb-5 md:mb-6 text-sm sm:text-base">{product.description}</p>
                  <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black w-full">
                    <Link href={product.link}>
                      {product.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center max-w-6xl mx-auto">
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl order-2 md:order-1">
              <Image
                src="/images/product-grading-caliper.jpg"
                alt="Sunflower seed grading and size measurement"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-base font-medium mb-3 md:mb-4">
                Direct Bayannur Processing
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6">
                Why Bulk Importers Source Directly From Our Bayannur Lines
              </h2>
              <p className="text-base md:text-lg text-gray-700 mb-5 md:mb-8">
                When you source from XingYi Trading, you're sourcing from a supplier that inspects, grades, and
                packs to your specification. See how{" "}
                <Link href="/compare" className="underline decoration-dotted hover:text-amber-600">
                  buying direct compares to going through a trading company or marketplace
                </Link>
                .
              </p>
              <div className="space-y-4 md:space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-amber-500 mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-base md:text-lg">{benefit.title}</h3>
                      <p className="text-gray-700 text-sm sm:text-base">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Series Comparison */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-12 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-3 md:mb-4">
              Quick Reference
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6">Which Series Is Right for You?</h2>
            <p className="text-base md:text-lg text-gray-700">
              Compare our wholesale in-shell specs side by side before exploring{" "}
              <Link href="/products/361-series" className="underline decoration-dotted hover:text-amber-600">
                361 raw sunflower seeds bulk
              </Link>
              ,{" "}
              <Link href="/products/363-series" className="underline decoration-dotted hover:text-amber-600">
                363 striped sunflower seeds bulk
              </Link>
              , or{" "}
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
                Download Export Spec Sheet
              </Link>
              <span className="text-gray-400">·</span>
              <Link href="/compare" className="font-semibold text-amber-700 underline hover:text-amber-600">
                Direct Factory vs. Trader Comparison
              </Link>
              <span className="text-gray-400">·</span>
              <Link href="/contact#quote-form" className="font-semibold text-amber-700 underline hover:text-amber-600">
                Request Wholesale FOB Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed B2B Buying Terms & Buyer Guide Links */}
      <ConfirmedBuyingTerms />

      {/* Packaging & Shipping */}
      <section className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-3 md:mb-4">
                Packaging & Shipping
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6">
                How Are Orders Packed and Shipped?
              </h2>
              <p className="text-base md:text-lg text-gray-700 mb-5 md:mb-6">
                All three series are packed after passing our full inspection line, in formats suited to bulk
                export or private-label repackaging.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Standard export bags: 25 kg woven bag, 50 lb bag, or FIBC (jumbo bag), with private-label options available
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Private-label and custom-branded packaging for repackagers</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Container-load shipments coordinated with your destination port and documentation needs
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/packaging-worker.jpg"
                alt="Packaging sunflower seeds for export"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ordering Process */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-3 md:mb-4">
              How It Works
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6">What Happens From Quote to Shipment?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {orderSteps.map((step, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl">
                <div className="bg-amber-500 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold mb-4">
                  {index + 1}
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-700 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-400 rounded-full text-sm font-medium mb-3 md:mb-4">
              FAQ
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6">How Do You Choose Between 361, 363, and TQ6?</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="bg-white dark:bg-gray-900 rounded-2xl px-6 md:px-8">
              {productsFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="border-gray-200 dark:border-gray-700">
                  <AccordionTrigger className="text-left font-bold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA & Inline Quote Section */}
      <section id="products-quote" className="py-14 md:py-20 bg-gray-900 text-white scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="inline-block px-4 py-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-base font-semibold mb-4">
                Direct Bayannur Export Desk
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Request an FOB Container Quote or 2 kg Sample
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 leading-relaxed">
                Tell us your target series (361, 363, or TQ6), container volume, and destination port. Every quote is written FOB in metric tonnes with exact bag weight and bags per container.
              </p>
              <ul className="space-y-3 text-base text-gray-200 mb-8">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>In-shell confectionery only (361 / 363 / TQ6) · MOQ 1×40HQ FCL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>ISO 22000 plant · 9 lines · up to 300 tons/day · 16-stage QC</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>25 kg, 50 lb, or FIBC bags · HS 1206 docs · 2 kg sample (buyer pays freight)</span>
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27d%20like%20an%20FOB%20container%20quote%20for%20361%2C%20363%2C%20or%20TQ6%20in-shell%20sunflower%20seeds."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-pos="products_bottom_cta"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base transition-colors"
                >
                  Chat on WhatsApp (+86 186 5336 9950)
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent text-white border-white/60 hover:bg-white/10 font-semibold text-base px-6 py-3.5 h-auto"
                >
                  <Link href="/spec-sheet">Export Spec Sheet (PDF)</Link>
                </Button>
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

// Sample data
const products = [
  {
    title: "361 Series — Raw Sunflower Seeds Bulk",
    description:
      "General-purpose in-shell confectionery grade for commercial roasters, bakery processors, wholesale distributors, and private-label FCL programs — graded through our 16-stage QC line.",
    image: "/images/361-1-mobile.webp",
    link: "/products/361-series",
    cta: "Explore 361 Bulk Supply",
  },
  {
    title: "363 Series — Striped Sunflower Seeds Bulk",
    description:
      "Premium raw elongated in-shell confectionery grade for branded roasting plants and high-spec retail packers — 16-stage optical and X-ray sorted in Bayannur.",
    image: "/images/363.jpg",
    link: "/products/363-series",
    cta: "Explore 363 Striped Bulk",
  },
  {
    title: "Tongqing No.6 (TQ6) Series",
    description:
      "Named large-kernel in-shell cultivar from Inner Mongolia for specialty roasters, jumbo-grade importers, and differentiated wholesale container programs.",
    image: "/images/product-seeds-closeup.webp",
    link: "/products/tq6-series",
    cta: "Explore TQ6 Series",
  },
]

const orderSteps = [
  {
    title: "Request a Quote",
    description: "Tell us your series, quantity, and destination via the contact form.",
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

const benefits = [
  {
    title: "16-Stage Quality Control",
    description: "Every batch runs through raw material inspection, color sorting, gravity separation, and X-ray detection.",
  },
  {
    title: "Direct From Bayannur",
    description: "Sourced from Inner Mongolia's sunflower-growing heartland — China's sunflower capital.",
  },
  {
    title: "Transparent Communication",
    description: "Regular updates and direct contact with our team throughout your order.",
  },
  {
    title: "Reliable Bulk Supply",
    description: "9 production lines and 300 tons daily output support consistent, on-time shipments.",
  },
  {
    title: "Flexible Packaging",
    description: "Packing configured to your order quantity and destination market requirements.",
  },
]

const productsFaqs = [
  {
    question: "Which series should I choose?",
    answer:
      "361 is our general-purpose in-shell confectionery grade for commercial roasting plants, industrial food processors, and high-volume FCL wholesale distribution. 363 is our premium raw elongated grade for branded roasting and high-spec packing lines. Tongqing No.6 (TQ6) is a distinct large-kernel cultivar for specialty roasters and jumbo-grade import programs. All three run through the same 16-stage screening, color-sorting, gravity-separation, and X-ray line — see the comparison table above or share your target market and we'll recommend a grade.",
  },
  {
    question: "Do all three series go through the same quality control?",
    answer:
      "Yes — every series passes through the same 16-stage inspection and grading line at our Bayannur facility before it's approved for packing, regardless of which series you order.",
  },
  {
    question: "Can I order a mix of series in one shipment?",
    answer:
      "Yes — tell us the quantity you need for each series and your destination in the quote form, and we'll confirm packaging and container details for a combined order.",
  },
  {
    question: "Do you supply hulled sunflower kernels or pumpkin seeds?",
    answer:
      "No — XingYi Trading supplies in-shell confectionery (striped, non-oil-type) sunflower seeds only across our 361, 363, and Tongqing No.6 (TQ6) series. We do not supply hulled kernels or pumpkin seeds.",
  },
  {
    question: "Do you offer private-label packaging on all series?",
    answer:
      "Yes — private-label and custom-branded packaging is available across all three series, with minimum quantity and lead time set in the quote. Tell us your target bag size and branding requirements in your quote request.",
  },
]
