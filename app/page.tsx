import HomePageClient, { type HomeLatestPost } from "@/components/home-page-client"
import { SchemaWebPage } from "@/components/schema"
import { getPublishedBlogPosts } from "@/lib/blog-posts"

export const revalidate = 3600

export const metadata = {
  title: "Sunflower Seed Manufacturer in China | XingYi Trading",
  description:
    "In-shell sunflower seed manufacturer in Bayannur, Inner Mongolia: 361, 363 and Tongqing No.6. 9 production lines, ISO 22000, MOQ one 40HQ container (~22 MT).",
  alternates: { canonical: "/" },
}

export default function Home() {
  const latestPosts: HomeLatestPost[] = getPublishedBlogPosts()
    .slice(0, 3)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      category: p.category,
      image: p.image,
    }))

  return (
    <>
      <SchemaWebPage
        name="Sunflower Seed Manufacturer in China | XingYi Trading"
        description="In-shell sunflower seed manufacturer in Bayannur, Inner Mongolia: 361, 363 and Tongqing No.6. 9 production lines, ISO 22000, MOQ one 40HQ container (~22 MT)."
        url="/"
      />
      <HomePageClient latestPosts={latestPosts} />
    </>
  )
}
