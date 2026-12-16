"use client"

import Link from "next/link"
import Image from "next/image"
import {
  CheckCircle,
  ChevronRight,
  Eye,
  Sprout,
  ShieldCheck,
  Globe,
  Target,
  Calendar,
  Factory,
  Package,
  Layers,
} from "lucide-react"
import { motion } from "framer-motion"
import { AnimatedButton } from "@/components/ui/animated-button"
import { HoverButton } from "@/components/ui/hover-button"
import { FadeIn } from "@/components/animations/fade-in"
import { StaggerIn } from "@/components/animations/stagger-in"
import { HoverCard } from "@/components/animations/hover-card"
import { CountUp } from "@/components/animations/count-up"
import { ScrollProgress } from "@/components/animations/scroll-progress"
import { ContactForm } from "@/components/contact-form"

export type HomeLatestPost = {
  slug: string
  title: string
  category: string
  image: string
}

const homeProducts = [
  {
    title: "361 Series In-Shell Sunflower Seeds",
    description:
      "Export-grade striped in-shell cultivar for high-volume roasters and wholesale packers. Graded through 16-stage screening, color sorting, and X-ray inspection; packed in 25 kg, 50 lb, or FIBC bags.",
    image: "/images/product-361-detail.webp",
    width: 700,
    height: 403,
    link: "/products/361-series",
  },
  {
    title: "363 Series Large-Caliber In-Shell",
    description:
      "Large-caliber raw in-shell grade for branded confectionery roasters and premium retail pack lines. Lot-specific size count per 50 g and moisture targets confirmed in your FOB quote.",
    image: "/images/product-363-detail.webp",
    width: 701,
    height: 584,
    link: "/products/363-series",
  },
  {
    title: "Tongqing No.6 (TQ6) In-Shell Series",
    description:
      "Long-striped Inner Mongolia in-shell cultivar built for specialty roasting markets. Supplied in 20ft FCL containers from our ISO 22000 facility with HS 1206 export documentation.",
    image: "/images/product-seeds-closeup.webp",
    width: 540,
    height: 390,
    link: "/products/tq6-series",
  },
]

const homeProcessSteps = [
  {
    title: "Raw Material Inspection",
    description: "Comprehensive sampling and analysis on all incoming raw materials.",
    image: "/images/process-01-raw-material-inspection.webp",
  },
  {
    title: "Stone Removal",
    description: "Elimination of stones, soil, metal, and glass.",
    image: "/images/process-04-stone-removal.webp",
  },
  {
    title: "Color Sorting",
    description: "Optical separation of discolored and defective kernels.",
    image: "/images/process-06-color-sorting.webp",
  },
  {
    title: "X-Ray Inspection",
    description: "Advanced X-ray detects and removes any remaining foreign objects.",
    image: "/images/process-11-xray-inspection.webp",
  },
]

const homeOrderSteps = [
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

export default function HomePageClient({ latestPosts }: { latestPosts: HomeLatestPost[] }) {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />

      {/* Hero Section with Static Background Image */}
      <section className="relative w-full overflow-hidden min-h-[540px] md:min-h-[600px] flex items-center py-14 md:py-20">
        {/* Background Image — plain <img> with a manual srcset instead of
            next/image: images.unoptimized is set (see next.config.mjs), so
            next/image can't generate responsive variants and was serving
            the same 2000px desktop file to mobile visitors too. */}
        <div className="absolute inset-0">
          <img
            src="/images/ai-sunflower-field-closeup-hero.webp"
            srcSet="/images/ai-sunflower-field-closeup-hero-mobile.webp 800w, /images/ai-sunflower-field-closeup-hero.webp 2000w"
            sizes="100vw"
            width={2000}
            height={1116}
            alt="Close-up of a blooming sunflower field, the crop behind XingYi Trading's sunflower seeds"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* Overlay for text readability — flat on mobile, a left-to-right gradient on
            larger screens so the sunflower field stays bright and colorful on the
            right where the product circle sits */}
        <div className="absolute inset-0 bg-black/55 z-10 lg:hidden" />
        <div className="absolute inset-0 z-10 hidden lg:block bg-gradient-to-r from-black/80 via-black/55 to-black/15" />

        {/* Hero Content */}
        <div className="relative z-30 w-full">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-block px-4 py-1.5 bg-amber-400 text-gray-950 rounded-full text-base font-semibold mb-4"
                >
                  ISO 22000 Certified · MOQ One 20ft Container · Bayannur Factory
                </motion.div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-5 drop-shadow-md leading-tight">
                  Bulk In-Shell Sunflower Seeds (361 / 363 / TQ6) —{" "}
                  <span className="text-amber-400">Verified Across 16 QC Checkpoints</span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-white/95 mb-6 md:mb-8 max-w-xl mx-auto lg:mx-0 drop-shadow-md leading-relaxed">
                  For confectionery roasters, wholesale packers, and bulk importers. Striped in-shell seeds graded on 9 lines (up to 300 tons/day) with color sorting and X-ray inspection — quoted FOB in metric tonnes.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                  <AnimatedButton
                    asChild
                    size="lg"
                    className="bg-amber-400 hover:bg-amber-300 text-gray-950 font-bold text-base px-6 sm:px-8 w-full sm:w-auto shadow-lg"
                    hoverEffect="lift"
                  >
                    <a href="#home-quote">
                      Get FOB Container Quote
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </a>
                  </AnimatedButton>
                  <HoverButton
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-black/30 text-white border-white hover:bg-white/20 hover:text-white font-semibold text-base px-6 sm:px-8 w-full sm:w-auto backdrop-blur-sm"
                    hoverEffect="glow"
                    rippleColor="rgba(255, 255, 255, 0.3)"
                  >
                    <Link href="/compare">
                      Compare 361 / 363 / TQ6
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </Link>
                  </HoverButton>
                </div>

                <p className="mt-5 text-base text-white/90 font-medium drop-shadow">
                  25 kg / 50 lb / FIBC Bags · Samples Available · Third-Party Inspection Welcome
                </p>
              </motion.div>

              {/* Product Shot — so visitors immediately see what we sell.
                  Plain div, no entrance animation and no `priority`: this
                  sits next to the background image which is the real LCP
                  candidate, and an opacity-gated motion wrapper was
                  delaying paint until framer-motion's JS executed. */}
              <div className="hidden lg:flex justify-center">
                <div className="relative w-[340px] h-[340px] xl:w-[400px] xl:h-[400px]">
                  <div className="absolute inset-0 rounded-full ring-4 ring-white/30 shadow-2xl" />
                  <Image
                    src="/images/product-hero-circle.webp"
                    alt="Close-up of XingYi Trading's confectionery sunflower seeds"
                    width={800}
                    height={800}
                    className="h-full w-full object-contain rounded-full"
                  />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-900 px-5 py-2 rounded-full shadow-lg text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                    361 · 363 · Tongqing No.6
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-8 md:mb-12 max-w-2xl mx-auto">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                What Do the Numbers Behind Every Shipment Look Like?
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-base">
                Every figure below reflects our own operations at Bayannur — see the full process on our
                About page.
              </p>
            </div>
          </FadeIn>
          <StaggerIn direction="up" staggerDelay={0.08}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 max-w-6xl mx-auto">
              <HoverCard>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 md:p-5 text-center h-full">
                  <Calendar className="h-5 w-5 md:h-6 md:w-6 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    <CountUp end={2014} separator="" />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-base mt-1">Founded</p>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 md:p-5 text-center h-full">
                  <Factory className="h-5 w-5 md:h-6 md:w-6 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    <CountUp end={9} />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-base mt-1">Production Lines</p>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 md:p-5 text-center h-full">
                  <Package className="h-5 w-5 md:h-6 md:w-6 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    <CountUp end={300} suffix="t" />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-base mt-1">Daily Output</p>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 md:p-5 text-center h-full">
                  <ShieldCheck className="h-5 w-5 md:h-6 md:w-6 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    ISO 22000
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-base mt-1">Food Safety Certified</p>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 md:p-5 text-center h-full">
                  <Layers className="h-5 w-5 md:h-6 md:w-6 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    <CountUp end={16} />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-base mt-1">QC Stages per Batch</p>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 md:p-5 text-center h-full">
                  <Globe className="h-5 w-5 md:h-6 md:w-6 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    1×20ft
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-base mt-1">Minimum Order</p>
                </div>
              </HoverCard>
            </div>
          </StaggerIn>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-10 md:mb-16 max-w-2xl mx-auto">
              <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-400 rounded-full text-sm font-medium mb-3 md:mb-4">
                Our Products
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gray-900 dark:text-white">
                What Sunflower Seed Series Does XingYi Offer?
              </h2>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300">
                Each series passes through the same 16-stage inspection line before it's approved for export.
              </p>
            </div>
          </FadeIn>
          <StaggerIn direction="up" staggerDelay={0.1}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
              {homeProducts.map((product) => (
                <HoverCard key={product.link}>
                  <Link
                    href={product.link}
                    className="group block bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={product.width}
                        height={product.height}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{product.title}</h3>
                      <p className="text-gray-700 dark:text-gray-300 text-base mb-4">{product.description}</p>
                      <span className="inline-flex items-center text-amber-600 dark:text-amber-400 font-medium text-base">
                        Learn More
                        <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </HoverCard>
              ))}
            </div>
            <div className="text-center mt-8 md:mt-10">
              <Link
                href="/products"
                className="inline-flex items-center text-amber-600 dark:text-amber-400 font-medium hover:underline"
              >
                View All Products
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </StaggerIn>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
              <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-400 rounded-full text-sm font-medium mb-3 md:mb-4">
                Our Purpose
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gray-900 dark:text-white">
                What Is XingYi Trading's Mission and Vision?
              </h2>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300">
                Built on quality, traceability, and trust.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            <FadeIn direction="left" delay={0.2}>
              <div className="bg-gray-50 dark:bg-gray-800 p-6 md:p-10 rounded-2xl shadow-md">
                <div className="flex items-center mb-4 md:mb-6 justify-center sm:justify-start">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-amber-100 dark:bg-amber-900 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mr-4"
                  >
                    <Target className="h-6 w-6 md:h-7 md:w-7 text-amber-600 dark:text-amber-400" />
                  </motion.div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 md:mb-6 text-sm sm:text-base text-center sm:text-left">
                  To deliver sunflower seeds that exceed buyer expectations. We're committed to:
                </p>
                <StaggerIn direction="up" staggerDelay={0.1}>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base text-left">
                      Sourcing from Bayannur's sunflower-growing heartland
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base text-left">
                      <Link href="/about#capabilities" className="underline decoration-dotted hover:text-amber-600">
                        16-stage inspection
                      </Link>{" "}
                      on every batch
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base text-left">
                      Transparent, traceable supply for every order
                    </p>
                  </div>
                </StaggerIn>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.4}>
              <div className="bg-gray-50 dark:bg-gray-800 p-6 md:p-10 rounded-2xl shadow-md">
                <div className="flex items-center mb-4 md:mb-6 justify-center sm:justify-start">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-amber-100 dark:bg-amber-900 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mr-4"
                  >
                    <Eye className="h-6 w-6 md:h-7 md:w-7 text-amber-600 dark:text-amber-400" />
                  </motion.div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 md:mb-6 text-sm sm:text-base text-center sm:text-left">
                  To be the most trusted sunflower seed exporter out of Inner Mongolia, recognized for:
                </p>
                <StaggerIn direction="up" staggerDelay={0.1}>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base text-left">
                      The standard for quality and grading consistency
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base text-left">
                      Sustainable cultivation across our growing region
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-amber-500 mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base text-left">
                      A reliable bulk partner across every market we serve
                    </p>
                  </div>
                </StaggerIn>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 md:py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <StaggerIn direction="up" staggerDelay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
              <HoverCard>
                <div className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-amber-100 dark:bg-amber-900 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <ShieldCheck className="h-7 w-7 md:h-8 md:w-8 text-amber-600 dark:text-amber-400" />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-gray-900 dark:text-white">
                    Quality Guaranteed
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                    Every batch runs through raw material inspection, color sorting, and X-ray detection before
                    packing.
                  </p>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-amber-100 dark:bg-amber-900 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Sprout className="h-7 w-7 md:h-8 md:w-8 text-amber-600 dark:text-amber-400" />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-gray-900 dark:text-white">
                    Grown in Bayannur
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                    Processed in Bayannur, in Inner Mongolia's sunflower-growing region.
                  </p>
                </div>
              </HoverCard>
              <HoverCard className="sm:col-span-2 md:col-span-1">
                <div className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-amber-100 dark:bg-amber-900 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Globe className="h-7 w-7 md:h-8 md:w-8 text-amber-600 dark:text-amber-400" />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-gray-900 dark:text-white">
                    Global Export
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                    Shipping in bulk to the Middle East, North America, South America, and Southeast Asia.
                  </p>
                </div>
              </HoverCard>
            </div>
          </StaggerIn>
        </div>
      </section>

      {/* Capabilities Preview */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-10 md:mb-16 max-w-2xl mx-auto">
              <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-400 rounded-full text-sm font-medium mb-3 md:mb-4">
                Our Capabilities
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gray-900 dark:text-white">
                What Does XingYi's Quality Control Process Involve?
              </h2>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300">
                A look at four of the 16 stages every batch passes through before packing.
              </p>
            </div>
          </FadeIn>
          <StaggerIn direction="up" staggerDelay={0.1}>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {homeProcessSteps.map((step, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="relative h-40">
                    <Image src={step.image} alt={step.title} width={800} height={429} className="h-full w-full object-cover" />
                    <div className="absolute top-2 left-2 bg-amber-500 text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center">
                      {index + 1}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm">{step.title}</h3>
                    <p className="text-gray-700 dark:text-gray-300 text-xs mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8 md:mt-10">
              <Link
                href="/about#capabilities"
                className="inline-flex items-center text-amber-600 dark:text-amber-400 font-medium hover:underline"
              >
                See the Full 16-Stage Process
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </StaggerIn>
        </div>
      </section>

      {/* Compare Us Teaser */}
      <section className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-8 md:p-12 text-center">
              <div className="inline-block px-4 py-2 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-400 rounded-full text-sm font-medium mb-4">
                Sourcing Direct
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                Should You Buy Direct or Through a Trading Company?
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg mb-6 max-w-2xl mx-auto">
                Both are legitimate ways to source sunflower seeds. See an honest, side-by-side comparison of
                pricing, quality control visibility, and communication speed before you decide.
              </p>
              <Link
                href="/compare"
                className="inline-flex items-center text-amber-600 dark:text-amber-400 font-medium hover:underline"
              >
                Compare Your Options
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Latest from the Blog */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-8 md:mb-12 max-w-2xl mx-auto">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Buyer Guides & Sourcing Resources
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-base">
                Grades, MOQ, FOB pricing, packaging, and export documentation for bulk sunflower seed buyers.
              </p>
            </div>
          </FadeIn>
          <StaggerIn direction="up" staggerDelay={0.1}>
            <div className="grid sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={800}
                      height={450}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 bg-amber-500 text-black text-sm font-semibold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-base text-gray-900 dark:text-white group-hover:text-amber-600 transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8 md:mt-10">
              <Link
                href="/blog"
                className="inline-flex items-center text-amber-600 dark:text-amber-400 font-medium hover:underline"
              >
                View All Articles
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </StaggerIn>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-10 md:mb-16 max-w-2xl mx-auto">
              <div className="inline-block px-4 py-1.5 bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300 rounded-full text-base font-semibold mb-3 md:mb-4">
                How It Works
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gray-900 dark:text-white">
                From FOB Container Quote to Port Delivery in 4 Steps
              </h2>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300">
                New to sourcing from China? Here's exactly what to expect, start to finish.
              </p>
            </div>
          </FadeIn>
          <StaggerIn direction="up" staggerDelay={0.1}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {homeOrderSteps.map((step, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl">
                  <div className="bg-amber-500 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold mb-4">
                    {index + 1}
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="text-gray-700 dark:text-gray-300 text-base">{step.description}</p>
                </div>
              ))}
            </div>
          </StaggerIn>
        </div>
      </section>

      {/* Inline Quote & Sample Section (Single-Page B2B Conversion Loop) */}
      <section id="home-quote" className="py-14 md:py-20 bg-gray-900 dark:bg-black text-white scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <FadeIn className="lg:col-span-5">
              <div className="inline-block px-4 py-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-base font-semibold mb-4">
                Direct Bayannur Export Desk
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Request Your FOB Container Quote or 2 kg Sample
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 leading-relaxed">
                Share your preferred series (361, 363, or TQ6), target container volume, and destination port. We quote FOB in metric tonnes with exact bag weight and bags per container written out.
              </p>
              <ul className="space-y-3 text-base text-gray-200 mb-8">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>MOQ one 20ft FCL container · 25 kg, 50 lb, or FIBC bags</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>ISO 22000 certified · 9 lines · up to 300 tons/day output</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>HS 1206 export docs &amp; third-party inspection welcome</span>
                </li>
              </ul>
              <a
                href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%27d%20like%20an%20FOB%20container%20quote%20or%20sample%20for%20in-shell%20sunflower%20seeds."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base w-full sm:w-auto transition-colors"
              >
                Chat Directly on WhatsApp (+86 186 5336 9950)
                <ChevronRight className="h-5 w-5" />
              </a>
            </FadeIn>

            <div className="lg:col-span-7 text-gray-900 dark:text-white">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
