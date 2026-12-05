import HomePageClient from "@/components/home-page-client"
import { SchemaWebPage } from "@/components/schema"

export const metadata = {
  title: "Sunflower Seed Manufacturer in China | XingYi Trading",
  description:
    "In-shell sunflower seed manufacturer in Bayannur, Inner Mongolia: 361, 363 and Tongqing No.6. 9 production lines, ISO 22000, MOQ one 20ft container.",
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <>
      <SchemaWebPage
        name="Sunflower Seed Manufacturer in China | XingYi Trading"
        description="In-shell sunflower seed manufacturer in Bayannur, Inner Mongolia: 361, 363 and Tongqing No.6. 9 production lines, ISO 22000, MOQ one 20ft container."
        url="/"
      />
      <HomePageClient />
    </>
  )
}
