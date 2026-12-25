"use client"

import type React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { Montserrat, Poppins } from "next/font/google"
import { AnimatePresence, motion } from "framer-motion"
import { usePathname } from "next/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AnalyticsEvents } from "@/components/analytics-events"
import { CookieConsent } from "@/components/cookie-consent"
import { SchemaOrganization, SchemaWebSite } from "@/components/schema"

import "@/app/globals.css"

// Initialize the fonts with display swap for better performance.
// Only 400/500/600/700 are actually used anywhere in the codebase (checked
// via grep for font-normal/medium/semibold/bold classes) — 300 and 800 were
// being preloaded on every page load for nothing, competing with the hero
// image for bandwidth on mobile.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <html lang="en" className={`${montserrat.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://wa.me" />
      </head>
      <body className={`${poppins.className} antialiased`}>
        <SchemaOrganization />
        <SchemaWebSite />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            {/* initial={false}: without it the server HTML ships <main style="opacity:0"> and nothing
                is visible (so the LCP element cannot paint) until JavaScript hydrates. Route-change
                transitions are unchanged. */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.main
                key={pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                className="flex-grow"
              >
                {children}
              </motion.main>
            </AnimatePresence>
            <Footer />
            <ScrollToTop />
            <WhatsAppButton />
            <AnalyticsEvents />
            <CookieConsent />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
