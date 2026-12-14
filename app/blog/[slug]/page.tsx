import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ArrowLeft, Calendar, Clock, BookOpen, Mail, Phone, Tag, ChevronRight, FileText, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { TableOfContents } from "@/components/blog/table-of-contents"
import { RichText } from "@/components/blog/rich-text"
import { getBlogPost, getPublishedBlogPosts, estimateReadTime, seriesInfo } from "@/lib/blog-posts"
import type { BlogSection } from "@/lib/blog-posts"
import { SchemaBlogPosting, SchemaBreadcrumb, SchemaFAQ } from "@/components/schema"

// Revalidate hourly so scheduled posts unlock on their publish date while
// serving fast cached HTML instead of forcing SSR on every request.
export const revalidate = 3600

export function generateStaticParams() {
  return getPublishedBlogPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)
  if (!post) return {}
  return {
    // `absolute` skips the root layout's "%s | XingYi Trading" template —
    // these titles are already tuned to fit Google's ~60-char SERP limit on
    // their own, so appending the brand suffix would push them over again.
    title: { absolute: post.seoTitle ?? post.title },
    description: post.seoDescription ?? post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article" as const,
      siteName: "XingYi Trading",
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.image, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt,
      images: [post.image],
    },
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function stripLinks(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1")
}

// FAQPage schema for sections genuinely phrased as a question with a direct
// answer — CTA headings ("Ready to Start Sourcing...") don't end in "?" with
// a matching body most of the time, so this naturally excludes them.
function getFaqItems(sections: BlogSection[]) {
  return sections
    .filter(
      (s): s is BlogSection & { heading: string; body: string[] } =>
        Boolean(s.heading?.trim().endsWith("?") && s.body && s.body.length > 0),
    )
    .map((s) => ({ q: s.heading, a: stripLinks(s.body.join(" ")) }))
}

const STOP_WORDS = new Set([
  "the", "and", "for", "from", "with", "how", "what", "why", "are", "you",
  "your", "sunflower", "seed", "seeds", "guide", "complete", "bulk", "china",
])

function getRelatedPosts(current: ReturnType<typeof getBlogPost>, all: ReturnType<typeof getPublishedBlogPosts>) {
  if (!current) return []
  const tokens = new Set(
    `${current.slug} ${current.title}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length >= 3 && !STOP_WORDS.has(t)),
  )
  const currentSeries = new Set(current.relatedSeries ?? [])
  const currentIdx = all.findIndex((p) => p.slug === current.slug)

  const scored = all
    .filter((p) => p.slug !== current.slug)
    .map((p, idx) => {
      let score = 0
      if (p.category === current.category) score += 3
      const pTokens = `${p.slug} ${p.title}`.toLowerCase().split(/[^a-z0-9]+/)
      for (const t of pTokens) {
        if (tokens.has(t)) score += 2
      }
      for (const s of p.relatedSeries ?? []) {
        if (currentSeries.has(s)) score += 1
      }
      // Deterministic ring distance tie-breaker so older posts also receive inlinks
      const ringDist = currentIdx >= 0 ? (idx - currentIdx + all.length) % all.length : idx
      return { post: p, score, ringDist }
    })
    .sort((a, b) => b.score - a.score || a.ringDist - b.ringDist)

  return scored.slice(0, 3).map((x) => x.post)
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)
  if (!post || new Date(post.date) > new Date()) notFound()

  const related = getRelatedPosts(post, getPublishedBlogPosts())
  const readTime = estimateReadTime(post.sections)
  const headedSections = post.sections.filter(
    (s): s is typeof s & { heading: string } => Boolean(s.heading),
  )
  const tocItems = headedSections.map((s) => ({ id: slugify(s.heading), label: s.heading }))
  const faqItems = getFaqItems(post.sections)

  return (
    <>
      <SchemaBlogPosting
        title={post.title}
        excerpt={post.excerpt}
        slug={post.slug}
        coverImage={post.image}
        date={post.date}
        dateModified={post.updatedDate ?? post.date}
        author={post.author}
        tags={[post.category]}
      />
      <SchemaBreadcrumb
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
      />
      {faqItems.length > 0 && <SchemaFAQ items={faqItems} />}
    <div className="flex min-h-screen flex-col">
      {/* Hero Image with overlaid title/meta */}
      <section className="relative h-[420px] sm:h-[480px] w-full overflow-hidden">
        <Image src={post.image} alt={post.title} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="container mx-auto px-4 pb-8">
            <div className="max-w-3xl">
              <Link
                href="/blog"
                className="inline-flex items-center text-white/80 hover:text-white text-sm mb-6 transition-colors"
              >
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                Back to Blog
              </Link>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-sm text-white rounded-full text-xs font-semibold border border-white/20 mb-4">
                <Tag className="h-3 w-3" />
                {post.category}
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {initials(post.author)}
                  </span>
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {readTime} min read
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
        <div className="container mx-auto px-4 py-3">
          <nav className="max-w-6xl mx-auto flex items-center gap-2 text-sm text-gray-500 overflow-hidden">
            <Link href="/" className="hover:text-amber-600 flex-shrink-0">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
            <Link href="/blog" className="hover:text-amber-600 flex-shrink-0">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="text-gray-700 truncate">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header + Body */}
      <section className="py-10 md:py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_320px] gap-10 lg:gap-12 items-start">
              {/* Main column */}
              <div>
                {/* Quick Summary callout */}
                <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 rounded-r-2xl p-6 mb-10">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span className="text-base font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">Quick Summary</span>
                  </div>
                  <p className="text-gray-800 dark:text-gray-200 text-base leading-relaxed">{post.excerpt}</p>
                </div>

                {/* Mobile-only Contents — on desktop this lives in the sticky sidebar below,
                    but that sidebar renders after all article content once the grid collapses
                    to one column, making it useless for quick navigation on mobile. */}
                <div className="mb-10 lg:hidden">
                  <TableOfContents items={tocItems} />
                </div>

                <div className="space-y-8">
                  {post.sections.map((section, index) => (
                    <div key={index}>
                      {section.heading && (
                        <h2
                          id={slugify(section.heading)}
                          className="text-2xl sm:text-3xl font-bold mb-4 pb-3 text-gray-900 dark:text-white border-b-2 border-amber-100 dark:border-amber-900/50 scroll-mt-24"
                        >
                          {section.heading}
                        </h2>
                      )}
                      {section.image && (
                        <figure className="my-6">
                          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden">
                            <Image
                              src={section.image.src}
                              alt={section.image.alt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 760px"
                              className="object-cover"
                            />
                          </div>
                          {section.image.caption && (
                            <figcaption className="text-base text-gray-600 dark:text-gray-400 mt-2 text-center">
                              {section.image.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                      {section.diagram && (
                        <figure className="my-6">
                          <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white p-2 sm:p-3">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={section.diagram.src}
                              alt={section.diagram.alt}
                              width={920}
                              height={420}
                              loading="lazy"
                              style={{ objectFit: "contain" }}
                              className="w-full h-auto block"
                            />
                          </div>
                          {section.diagram.caption && (
                            <figcaption className="text-base text-gray-600 dark:text-gray-400 mt-2 text-center">
                              {section.diagram.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                      {section.body?.map((paragraph, pIndex) => (
                        <p key={pIndex} className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">
                          <RichText text={paragraph} />
                        </p>
                      ))}
                      {section.callout && (
                        <aside className="my-6 rounded-2xl border-l-4 border-amber-500 bg-amber-50/80 dark:bg-amber-900/20 px-6 py-4">
                          <p className="text-base font-bold text-amber-900 dark:text-amber-300 mb-1">
                            {section.callout.label}
                          </p>
                          <p className="text-base text-gray-800 dark:text-gray-200 leading-relaxed">
                            <RichText text={section.callout.text} />
                          </p>
                        </aside>
                      )}
                      {section.list && (
                        <ul className="space-y-3 my-4">
                          {section.list.map((item, lIndex) => (
                            <li key={lIndex} className="flex items-start text-gray-700 dark:text-gray-300 text-lg">
                              <span className="text-amber-500 mr-3 mt-1.5 flex-shrink-0">&#8226;</span>
                              <span>
                                <RichText text={item} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.table && (
                        <div className="overflow-x-auto my-6 rounded-2xl border border-gray-200 dark:border-gray-700">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-gray-50 dark:bg-gray-800">
                                {section.table.headers.map((header, hIndex) => (
                                  <th key={hIndex} className="px-4 py-3 font-bold text-gray-900 dark:text-white text-base">
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row, rIndex) => (
                                <tr key={rIndex} className="border-t border-gray-200 dark:border-gray-700">
                                  {row.map((cell, cIndex) => (
                                    <td key={cIndex} className="px-4 py-3 text-gray-700 dark:text-gray-300 text-base">
                                      <RichText text={cell} />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {index === 1 && post.sections.length >= 4 && (
                        <aside className="my-8 rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <p className="text-base font-bold text-gray-900 dark:text-white">
                              Direct Bayannur ISO 22000 Supply (361 · 363 · TQ6 In-Shell)
                            </p>
                            <p className="text-base text-gray-700 dark:text-gray-300 mt-0.5">
                              MOQ 1×20ft FCL FOB · 25 kg / 50 lb / FIBC · 2 kg golden samples available.
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2.5 shrink-0">
                            <Link
                              href="/contact?intent=sample#quote-form"
                              className="inline-flex items-center justify-center rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base px-4 py-2.5 transition-colors"
                            >
                              Request Sample / FOB
                            </Link>
                            <a
                              href="https://wa.me/8618653369950?text=Hello%20XingYi%20Trading%2C%20I%20was%20reading%20your%20guide%20and%20would%20like%20current%20FOB%20pricing%20and%202kg%20sample%20details."
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cta-pos="blog_mid"
                              className="inline-flex items-center justify-center rounded-lg bg-[#25D366] hover:bg-[#1fb857] text-white font-semibold text-base px-4 py-2.5 transition-colors"
                            >
                              WhatsApp Direct
                            </a>
                          </div>
                        </aside>
                      )}
                    </div>
                  ))}
                </div>

                {["Health & Nutrition", "Beauty & Wellness"].includes(post.category) && (
                  <aside className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm leading-relaxed text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
                    <strong className="font-semibold text-gray-700 dark:text-gray-300">
                      Note:
                    </strong>{" "}
                    This article is for general information only and is not medical advice.
                    XingYi Trading is a sunflower seed supplier, not a medical provider — consult
                    a qualified professional for health decisions. Nutritional figures are drawn
                    from public sources such as USDA FoodData Central and the NIH.
                  </aside>
                )}

                {post.relatedSeries && post.relatedSeries.length > 0 && (
                  <div className="mt-16">
                    <h3 className="text-lg font-bold mb-4 text-gray-900">Featured in This Article</h3>
                    <div className="flex flex-wrap gap-3">
                      {post.relatedSeries.map((seriesSlug) => {
                        const series = seriesInfo[seriesSlug]
                        if (!series) return null
                        return (
                          <Link
                            key={seriesSlug}
                            href={series.href}
                            className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-700 font-medium text-sm hover:bg-amber-200 transition-colors"
                          >
                            {series.name}
                            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div
                  className="mt-10 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center"
                >
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Sourcing In-Shell Sunflower Seeds for Your Business?</h3>
                  <p className="text-gray-700 dark:text-gray-300 text-base mb-6">
                    Contact XingYi Trading for FOB container pricing and samples (buyer pays courier shipping) on our 361, 363, and TQ6 in-shell series. MOQ: 1×20ft container · ISO 22000.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-base px-5 py-2.5 h-auto">
                      <Link href="/contact#quote-form">
                        Request a Quote
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="border-green-600 text-green-700 dark:text-green-400 dark:border-green-500 hover:bg-green-50 dark:hover:bg-green-950/40 font-semibold text-base px-5 py-2.5 h-auto">
                      <a href="https://wa.me/8618653369950" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Chat on WhatsApp
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="font-semibold text-base px-5 py-2.5 h-auto">
                      <Link href="/spec-sheet">
                        <FileText className="mr-2 h-4 w-4" />
                        Export Spec Sheet
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Author Card */}
                <div className="mt-10 flex items-center gap-4 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <span className="relative h-14 w-14 rounded-full overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
                    <Image
                      src={post.author === "XingYi Trading" || post.author.includes("XingYi") ? "/images/logo.png" : "/images/james-feng.jpg"}
                      alt={post.author}
                      fill
                      sizes="56px"
                      className={post.author === "XingYi Trading" || post.author.includes("XingYi") ? "object-contain p-1" : "object-cover"}
                    />
                  </span>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white text-base">{post.author}</p>
                    <p className="text-gray-600 dark:text-gray-400 text-base">XingYi Trading — Bayannur, Inner Mongolia (ISO 22000)</p>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <aside className="space-y-6 lg:sticky lg:top-24">
                <div className="hidden lg:block">
                  <TableOfContents items={tocItems} />
                </div>

                <div className="bg-amber-500 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Request a Quote</h3>
                  <p className="text-white/90 text-sm mb-5">
                    Tell us your series, quantity, and destination — our team responds with pricing.
                  </p>
                  <Button asChild className="w-full bg-white hover:bg-gray-100 text-amber-700 font-semibold">
                    <Link href="/contact#quote-form">
                      Get a Quote
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <div className="mt-5 pt-5 border-t border-white/20 space-y-2 text-sm">
                    <a href="mailto:james@isunflowerseeds.com" className="flex items-center gap-2 text-white/90 hover:text-white">
                      <Mail className="h-4 w-4" />
                      james@isunflowerseeds.com
                    </a>
                    <a href="https://wa.me/8618653369950" className="flex items-center gap-2 text-white/90 hover:text-white">
                      <Phone className="h-4 w-4" />
                      +86 186 5336 9950
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold mb-8 text-center">More in {post.category}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/blog/${relatedPost.slug}`}
                    className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {relatedPost.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(relatedPost.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {estimateReadTime(relatedPost.sections)} min read
                        </span>
                      </div>
                      <h3 className="font-bold group-hover:text-amber-600 transition-colors">
                        {relatedPost.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
    </>
  )
}
