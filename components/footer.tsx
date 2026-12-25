import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CookieSettingsButton } from "@/components/cookie-consent"

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white">
      <div className="container py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {/* Company Info */}
          <div className="text-center sm:text-left">
            <Link href="/" className="flex items-center gap-2 mb-4 sm:mb-6 justify-center sm:justify-start">
              <div className="relative h-9 w-[140px]">
                <Image src="/images/logo.png" alt="XingYi Trading" width={340} height={85} sizes="140px" className="h-full w-full object-contain object-left" />
              </div>
            </Link>
            <p className="text-gray-300 mb-6 text-base">
              Premium sunflower seeds from Bayannur, Inner Mongolia — China's sunflower capital. Cultivated,
              processed, and exported with rigorous quality control since 2014.
            </p>
          </div>

          {/* Products */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4 text-white">Our Products</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link
                  href="/products"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  All Sunflower Seeds
                </Link>
              </li>
              <li>
                <Link
                  href="/products/361-series"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  361 Series
                </Link>
              </li>
              <li>
                <Link
                  href="/products/363-series"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  363 Series
                </Link>
              </li>
              <li>
                <Link
                  href="/products/tq6-series"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  Tongqing No.6 (TQ6) Series
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/about#capabilities"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  Our Capabilities
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  Direct vs. Marketplace
                </Link>
              </li>
              <li>
                <Link
                  href="/spec-sheet"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  Export Spec Sheet (PDF)
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#faq"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Information</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start justify-center sm:justify-start">
                <MapPin className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-base text-left">
                  Linhe First Farm, Linhe District, Bayannur City, Inner Mongolia, China
                </span>
              </li>
              <li className="flex items-start justify-center sm:justify-start">
                <Phone className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <a href="https://wa.me/8618653369950" className="text-gray-300 text-base hover:text-amber-400 transition-colors">
                  +86 186 5336 9950 (WhatsApp)
                </a>
              </li>
              <li className="flex items-start justify-center sm:justify-start">
                <Mail className="h-5 w-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                <a href="mailto:james@isunflowerseeds.com" className="text-gray-300 text-base hover:text-amber-400 transition-colors">
                  james@isunflowerseeds.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Button
                asChild
                className="bg-amber-500 hover:bg-amber-600 text-black font-medium w-full transition-all duration-300"
              >
                <Link href="/contact#quote-form">Request a Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Buyer guides: sitewide links to key guides so crawlers reach them from every page */}
        <nav aria-label="Buyer guides" className="border-t border-gray-800 mt-8 sm:mt-10 pt-6 max-w-6xl mx-auto">
          <h3 className="text-lg font-semibold mb-4 text-white text-center sm:text-left">Buyer Guides</h3>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4 text-center sm:text-left">
            {[
              ["striped-in-shell-sunflower-seeds-bulk-buying-guide", "Striped In-Shell Bulk Guide"],
              ["361-vs-363-vs-tongqing-no6-comparison", "361 vs. 363 vs. TQ6 Comparison"],
              ["sunflower-seed-moq-explained", "Minimum Order Quantity Explained"],
              ["fob-pricing-sunflower-seeds", "FOB Pricing for Sunflower Seeds"],
              ["sunflower-seed-hs-codes-export-documentation", "HS Code 1206 & Export Docs"],
              ["sunflower-seed-moisture-content-purity-standards", "Moisture and Purity Standards"],
              ["sourcing-sunflower-seeds-middle-east", "Sourcing for the Middle East"],
              ["sourcing-sunflower-seeds-north-america", "Sourcing for North America"],
            ].map(([slug, label]) => (
              <li key={slug}>
                <Link
                  href={`/blog/${slug}`}
                  className="text-gray-300 text-base hover:text-amber-400 transition-colors inline-block"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 sm:mt-10 pt-6 text-center text-gray-300 text-base max-w-6xl mx-auto">
          <p>&copy; {new Date().getFullYear()} XingYi Trading (Inner Mongolia XingYi Trading Co., Ltd). All rights reserved.</p>
          <p className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
            <CookieSettingsButton className="hover:text-amber-400 transition-colors" />
          </p>
        </div>
      </div>
    </footer>
  )
}
