import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { blogCategories, getPublishedBlogPosts } from "@/lib/blog-posts"
import { BlogGrid, type BlogPostSummary } from "@/components/blog/blog-grid"
import { FeaturedPost } from "@/components/blog/featured-post"
import { SchemaBreadcrumb, SchemaItemList } from "@/components/schema"
import { pageSocial } from "@/lib/seo"

// Revalidate hourly so scheduled posts appear automatically on their publish date
// without re-rendering full post payloads dynamically on every visitor request.
export const revalidate = 3600

const pageTitle = "Sunflower Seed Import Guides for Buyers"
const pageDescription =
  "Guides for bulk sunflower seed buyers: grades, MOQ, FOB pricing, inspection, packaging and export documents, from a Bayannur in-shell seed supplier."

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/blog" },
  ...pageSocial(pageTitle, pageDescription, "/blog"),
}

export default function BlogPage() {
  // getPublishedBlogPosts() returns newest-first, so the first post is
  // always the correct "latest" spotlight — no separate sort needed here.
  const blogPosts = getPublishedBlogPosts()
  const [featuredPost, ...remainingPosts] = blogPosts
  const postSummaries: BlogPostSummary[] = remainingPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    date: post.date,
    image: post.image,
  }))
  return (
    <>
      <SchemaBreadcrumb crumbs={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }]} />
      <SchemaItemList
        name="Sunflower Seed Import & Sourcing Guides"
        description={pageDescription}
        url="/blog"
        items={blogPosts.map((post, index) => ({
          name: post.title,
          url: `/blog/${post.slug}`,
          position: index + 1,
        }))}
      />
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[450px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/images/ai-blog-hero-seeds-flatlay.webp"
          alt="In-shell confection sunflower seeds and bulk sourcing reference guides"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            Sunflower Seed Buyer Guides
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl sm:max-w-2xl">
            Practical guides on 361, 363 and TQ6 grades, MOQ, FOB pricing, packaging, quality inspection and export documents.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          {featuredPost && <FeaturedPost post={featuredPost} />}
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 md:mb-14 text-gray-900 dark:text-white">
            All Buyer Guides & Articles
          </h2>
          <BlogGrid posts={postSummaries} categories={blogCategories} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900 dark:text-white">
              Sourcing Sunflower Seeds for Your Business?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Contact XingYi Trading for pricing and samples (the buyer pays shipping) on our 361, 363, and TQ6 series.
            </p>
            <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black font-semibold">
              <Link href="/contact#quote-form">
                Request a Quote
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
