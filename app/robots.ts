import type { MetadataRoute } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://isunflowerseeds.com"

const NAMED_BOTS = [
  // Traditional search engines
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "Slurp",
  "DuckDuckBot",
  "Baiduspider",
  "YandexBot",
  "ia_archiver",
  // AI search & LLM crawlers
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "anthropic-ai",
  "Claude-Web",
  "Google-Extended",
  "Googlebot-AI",
  "PerplexityBot",
  "FacebookBot",
  "Meta-ExternalAgent",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "cohere-ai",
  "YouBot",
  "MistralBot",
  "Bytespider",
  "Amazonbot",
  "Diffbot",
  "AI2Bot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      ...NAMED_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/"],
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
