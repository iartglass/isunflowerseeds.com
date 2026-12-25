import type { MetadataRoute } from "next"
import { getPublishedBlogPosts } from "@/lib/blog-posts"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://isunflowerseeds.com"

// Revalidate hourly so scheduled posts enter the sitemap on their publish date
// without forcing per-request dynamic rendering on every crawler hit.
export const revalidate = 3600

// lastModified must reflect real content changes, not the time the sitemap was
// generated (a constant "now" teaches crawlers to ignore the field). Update these
// dates when the matching page, or the article set, is actually changed.
const PAGE_MODIFIED = {
  home: "2026-12-05",
  about: "2026-12-10",
  products: "2026-12-10",
  series: "2026-12-10",
  compare: "2026-10-16",
  contact: "2026-12-05",
  blogIndex: "2026-12-10",
}
// Date of the V5 revision that rewrote every article published before it.
const ARTICLES_REVISED = "2026-10-25"

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts = getPublishedBlogPosts()
  const d = (iso: string) => new Date(iso)
  const latestPostDate = blogPosts[0]?.date && blogPosts[0].date > PAGE_MODIFIED.blogIndex
    ? blogPosts[0].date
    : PAGE_MODIFIED.blogIndex

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: d(PAGE_MODIFIED.home), changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteUrl}/about`, lastModified: d(PAGE_MODIFIED.about), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/products`, lastModified: d(PAGE_MODIFIED.products), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/products/361-series`, lastModified: d(PAGE_MODIFIED.series), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/products/363-series`, lastModified: d(PAGE_MODIFIED.series), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/products/tq6-series`, lastModified: d(PAGE_MODIFIED.series), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/compare`, lastModified: d(PAGE_MODIFIED.compare), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/spec-sheet`, lastModified: d(PAGE_MODIFIED.products), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact`, lastModified: d(PAGE_MODIFIED.contact), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/privacy-policy`, lastModified: d("2026-12-25"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/blog`, lastModified: d(latestPostDate), changeFrequency: "weekly", priority: 0.65 },
  ]

  const blogEntries: MetadataRoute.Sitemap = blogPosts.filter((post) => !post.noindex).map((post) => {
    const effective = [post.date, post.updatedDate ?? "", ARTICLES_REVISED].sort().pop()!
    return {
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: d(effective),
      changeFrequency: "monthly",
      priority: 0.6,
    }
  })

  return [...staticRoutes, ...blogEntries]
}
