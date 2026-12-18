// JSON-LD structured data components for SEO
// Usage: <SchemaOrganization />, <SchemaWebPage .../>, etc. — each renders a <script type="application/ld+json"> tag

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://isunflowerseeds.com"
const COMPANY_NAME = "XingYi Trading"

// ── Shared org reference used inside other schemas ─────────────────────────
const orgRef = {
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: COMPANY_NAME,
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/icon.png`,
    width: 500,
    height: 500,
  },
}

// Shared terms applied to every catalog Offer. Wholesale is quote-based, so
// there is no public unit price to state. Rather than leave the Offer empty
// (bare `itemOffered`) or fabricate a `price`, each Offer carries the terms
// that ARE true: it is in stock, sold by XingYi, and priced on request. The
// PriceSpecification states the currency + quote model without inventing a
// number, so the Offer is a complete, non-misleading node.
const wholesaleOfferTerms = {
  businessFunction: "http://purl.org/goodrelations/v1#Sell",
  seller: { "@id": `${BASE_URL}/#organization` },
  priceSpecification: {
    "@type": "PriceSpecification",
    priceCurrency: "USD",
    valueAddedTaxIncluded: false,
    description:
      "Wholesale, quoted FOB in metric tonnes on request — minimum order one 40HQ container (~22 MT).",
  },
}

// ── Organization (homepage / about) ───────────────────────────────────────
export function SchemaOrganization() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: COMPANY_NAME,
    legalName: "Inner Mongolia XingYi Trading Co., Ltd",
    alternateName: ["Inner Mongolia Xing Yi Trading Co., Ltd.", "Xingyi Trading"],
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/icon.png`,
      width: 500,
      height: 500,
    },
    image: `${BASE_URL}/images/facility-exterior-1.jpg`,
    description:
      "XingYi Trading is a sunflower seed exporter based in Bayannur, Inner Mongolia — China's sunflower capital. 9 production lines, 300 tons daily output, 16-stage quality control and ISO 22000 food safety certification, operating since 2014.",
    foundingDate: "2014",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Linhe First Farm",
      addressLocality: "Linhe District, Bayannur City",
      addressRegion: "Inner Mongolia",
      addressCountry: "CN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+8618653369950",
        contactType: "sales",
        availableLanguage: ["English", "Chinese"],
        email: "james@isunflowerseeds.com",
        areaServed: "Worldwide",
      },
    ],
    sameAs: [],
    areaServed: "Worldwide",
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Food Safety Management System Certification",
      name: "ISO 22000",
      description:
        "ISO 22000 food safety management system certification for in-shell confectionery sunflower seed processing in Bayannur, Inner Mongolia.",
    },
    knowsAbout: [
      "Sunflower Seeds",
      "361 Series Sunflower Seeds",
      "363 Series Sunflower Seeds",
      "Tongqing No.6 (TQ6) Sunflower Seeds",
      "361/363/TQ6 Export Processing",
      "Confectionery Sunflower Seeds",
      "16-Stage Quality Control Process",
      "ISO 22000 Food Safety Management",
      "Bulk Agricultural Export",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Sunflower Seed Product Range",
      // Each Offer carries the shared quote-based wholesale terms (in stock,
      // sold by XingYi, priced on request — see wholesaleOfferTerms) and a
      // substantive nested Product (brand / category / description) instead of
      // a bare name+url stub. No price is fabricated.
      itemListElement: [
        {
          "@type": "Offer",
          ...wholesaleOfferTerms,
          itemOffered: {
            "@type": "Product",
            name: "361 Series Sunflower Seeds",
            url: `${BASE_URL}/products/361-series`,
            brand: { "@type": "Brand", name: COMPANY_NAME },
            category: "Confectionery sunflower seeds (in-shell, non-oil-type)",
            description:
              "General-purpose confectionery grade for snacking, baking, garnishing, and private-label packaging.",
          },
        },
        {
          "@type": "Offer",
          ...wholesaleOfferTerms,
          itemOffered: {
            "@type": "Product",
            name: "363 Series Sunflower Seeds",
            url: `${BASE_URL}/products/363-series`,
            brand: { "@type": "Brand", name: COMPANY_NAME },
            category: "Confectionery sunflower seeds (in-shell, non-oil-type)",
            description:
              "Premium raw grade, suited to branded and health-focused products.",
          },
        },
        {
          "@type": "Offer",
          ...wholesaleOfferTerms,
          itemOffered: {
            "@type": "Product",
            name: "Tongqing No.6 (TQ6) Series Sunflower Seeds",
            url: `${BASE_URL}/products/tq6-series`,
            brand: { "@type": "Brand", name: COMPANY_NAME },
            category: "Confectionery sunflower seeds (in-shell, non-oil-type)",
            description:
              "A named cultivar with a larger kernel, sourced from Inner Mongolia.",
          },
        },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── FAQPage (pages with FAQ sections) ─────────────────────────────────────
// Kept intentionally, NOT removed and NOT converted to QAPage:
//   • Google retired the FAQ rich result for all sites on 2026-05-07, so this
//     no longer earns a SERP feature — but it is valid, matches the visible
//     Accordion content 1:1, and still aids LLM/answer-engine parsing. Removal
//     would only lose that, so we leave it in place.
//   • It stays FAQPage (not QAPage) because the entries are company-authored
//     Q&A. QAPage is for a single question with multiple user-submitted
//     answers (forum/community), which does not describe this content.
// Do not re-add FAQPage elsewhere purely for Google SERP benefit, and do not
// claim a confirmed AI-citation benefit from it.
export function SchemaFAQ({ items }: { items: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── BreadcrumbList ─────────────────────────────────────────────────────────
export function SchemaBreadcrumb({
  crumbs,
}: {
  crumbs: { name: string; url: string }[]
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${BASE_URL}${c.url}`,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── BlogPosting ────────────────────────────────────────────────────────────
export function SchemaBlogPosting({
  title,
  excerpt,
  slug,
  coverImage,
  date,
  dateModified,
  author,
  tags,
}: {
  title: string
  excerpt: string
  slug: string
  coverImage: string
  date: string
  dateModified?: string
  author: string
  tags: string[]
}) {
  const url = `${BASE_URL}/blog/${slug}`
  const isOrgAuthor =
    author === COMPANY_NAME ||
    author.includes("XingYi") ||
    author.toLowerCase().includes("team")
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: title,
    description: excerpt,
    url,
    image: coverImage.startsWith("http") ? coverImage : `${BASE_URL}${coverImage}`,
    datePublished: date,
    dateModified: dateModified ?? date,
    // A company or team byline is an Organization; a personal byline stays a Person.
    author:
      author === COMPANY_NAME
        ? orgRef
        : isOrgAuthor
          ? {
              "@type": "Organization",
              "@id": `${BASE_URL}/#organization`,
              name: author,
              url: `${BASE_URL}/about`,
              parentOrganization: orgRef,
            }
          : {
              "@type": "Person",
              name: author,
              url: `${BASE_URL}/about`,
              worksFor: orgRef,
            },
    publisher: orgRef,
    keywords: tags.join(", "),
    inLanguage: "en",
    isPartOf: {
      "@type": "Blog",
      "@id": `${BASE_URL}/blog`,
      name: "XingYi Trading Blog",
      publisher: orgRef,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── WebPage (generic pages — about, contact, etc.) ─────────────────────────
export function SchemaWebPage({
  name,
  description,
  url,
}: {
  name: string
  description: string
  url: string
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    // Root canonical is rendered without a trailing slash; keep schema url identical.
    url: url === "/" ? BASE_URL : `${BASE_URL}${url}`,
    publisher: orgRef,
    inLanguage: "en",
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── Product (product series pages — factual B2B entity markup, no fabricated price/reviews) ──
export function SchemaProduct({
  name,
  alternateName,
  description,
  url,
  image,
  sku,
}: {
  name: string
  alternateName?: string[]
  description: string
  url: string
  image: string
  sku: string
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${BASE_URL}${url}#product`,
    name,
    ...(alternateName && alternateName.length > 0 ? { alternateName } : {}),
    description,
    sku,
    url: `${BASE_URL}${url}`,
    image: image.startsWith("http") ? image : `${BASE_URL}${image}`,
    brand: { "@type": "Brand", name: COMPANY_NAME },
    manufacturer: orgRef,
    category: "Confectionery In-Shell Sunflower Seeds (Non-Oil-Type)",
    countryOfOrigin: {
      "@type": "Country",
      name: "China",
    },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Origin Region", value: "Bayannur, Inner Mongolia, China" },
      { "@type": "PropertyValue", name: "Form", value: "In-shell confectionery sunflower seeds" },
      { "@type": "PropertyValue", name: "Minimum Order Quantity", value: "One 40HQ container (~22 MT)" },
      { "@type": "PropertyValue", name: "Packaging Options", value: "25 kg woven bag, 50 lb bag, FIBC jumbo bag" },
      { "@type": "PropertyValue", name: "Grading Process", value: "16-stage grading line (screening, stone removal, color sorting, gravity separation, X-ray)" },
      { "@type": "PropertyValue", name: "Food Safety Certification", value: "ISO 22000" },
      { "@type": "PropertyValue", name: "Trade Term", value: "FOB (quoted in metric tonnes)" },
    ],
    offers: {
      "@type": "Offer",
      ...wholesaleOfferTerms,
      url: `${BASE_URL}${url}`,
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        unitText: "40HQ container",
        minValue: 1,
      },
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── WebSite (homepage) ────────────────────────────────────────────────────
export function SchemaWebSite() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: COMPANY_NAME,
    url: BASE_URL,
    publisher: orgRef,
    inLanguage: "en",
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── ItemList (any page that lists multiple items — blog index, product catalog) ──
export function SchemaItemList({
  name = "Sunflower Seed Import & Sourcing Guides",
  description = "B2B buying guides on sunflower seed grades, MOQ, FOB pricing, packaging, and export documents from XingYi Trading.",
  url = "/blog",
  items,
}: {
  name?: string
  description?: string
  url?: string
  items: { name: string; url: string; position: number }[]
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    url: `${BASE_URL}${url}`,
    numberOfItems: items.length,
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      url: `${BASE_URL}${item.url}`,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
