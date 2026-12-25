import type { Metadata } from "next"
import { SchemaBreadcrumb } from "@/components/schema"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How XingYi Trading collects, uses and protects the personal information you send through isunflowerseeds.com.",
  alternates: { canonical: "https://isunflowerseeds.com/privacy-policy" },
}

const sections: { title: string; paragraphs: string[] }[] = [
  { title: "Who is responsible", paragraphs: ["This website is operated by Inner Mongolia XingYi Trading Co., Ltd (the \"Company\", \"we\", \"us\"), trading as XingYi Trading, in Bayannur City, Inner Mongolia, China. We decide how and why your personal information is used. You can reach us at the email address at the end of this page."] },
  { title: "What we collect", paragraphs: ["What you give us: your name, company, email, phone or WhatsApp number, country, and the details of your project or order, including files you send.", "Business records: quotes, orders, invoices, payment and shipping details for the orders we handle for you.", "Technical data: IP address, browser type, device and pages visited, recorded by our web server and by the tools we use to run the site. When you send a form, we also receive the page you sent it from.", "We do not ask for sensitive personal information, and we ask you not to send it."] },
  { title: "How we use it", paragraphs: ["To answer your inquiry, prepare quotes, arrange samples and fulfil orders.", "To invoice you, collect payment and keep business and tax records.", "To arrange export shipping and documents.", "To keep this website secure and working, and to understand how it is used.", "To meet legal obligations and to protect our rights."] },
  { title: "Our legal basis", paragraphs: ["We handle personal information where it is needed to take steps at your request or to perform a contract with you, where we have a legitimate interest in running and securing our business, where the law requires it, or where you have given consent. We act in line with applicable law, including the Personal Information Protection Law of the People's Republic of China, and, where it applies to you, the GDPR."] },
  { title: "Who we share it with", paragraphs: ["We do not sell your personal information. We share it only as needed with:", "Service providers that host this website, deliver contact form messages (Web3Forms), and provide email, messaging (such as WhatsApp) and analytics (Google Analytics).", "Freight forwarders, couriers and banks involved in your order or payment.", "Professional advisers, and authorities where the law requires it."] },
  { title: "Where it is processed", paragraphs: ["We are based in China, so your information is processed in China and may be handled by providers in other countries."] },
  { title: "How long we keep it", paragraphs: ["We keep inquiry information for up to three years after our last contact with you. We keep order, invoice and payment records for as long as the law requires. We then delete or anonymise the information."] },
  { title: "Security", paragraphs: ["We use reasonable technical and organisational measures to protect personal information. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security."] },
  { title: "Your rights", paragraphs: ["Depending on where you live, you may ask us to give you access to your personal information, correct it, delete it, restrict or stop our use of it, or give it to you in a portable form. You may withdraw consent at any time. To exercise a right, email us. We may need to verify your identity first. You may also complain to your local data protection authority."] },
  { title: "Cookies and analytics", paragraphs: ["This website uses Google Analytics to count visits and see which pages are used, such as how many people send a form or open WhatsApp. In the European Economic Area, the United Kingdom and Switzerland, Google Analytics sets cookies only after you accept them. Elsewhere they are on unless you decline. You can change your choice at any time with Cookie Settings at the bottom of every page. We do not use advertising cookies. Google processes this data under its own privacy policy."] },
  { title: "Children", paragraphs: ["This website is for businesses and is not directed at children. We do not knowingly collect information from children."] },
  { title: "Other websites", paragraphs: ["Links to other sites, such as WhatsApp, lead to services with their own privacy policies. We are not responsible for them."] },
  { title: "Changes", paragraphs: ["We may update this policy. The date at the top shows the latest version."] },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <SchemaBreadcrumb crumbs={[{ name: "Home", url: "/" }, { name: "Privacy Policy", url: "/privacy-policy" }]} />
      <div className="bg-white dark:bg-gray-900 py-12 md:py-16">
        <div className="container mx-auto max-w-3xl px-4 text-base leading-relaxed text-gray-700 dark:text-gray-300">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Privacy Policy</h1>
          <p className="mt-3">How we handle the personal information you give us. Last updated: December 25, 2026.</p>
          {sections.map((s, i) => (
            <section key={s.title} id={s.title === "Cookies and analytics" ? "cookies" : undefined} className="mt-8 scroll-mt-28">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{i + 1}. {s.title}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-3">{p}</p>
              ))}
            </section>
          ))}
          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{sections.length + 1}. Contact</h2>
            <p className="mt-3">
              Questions about this policy:{" "}
              <a href="mailto:james@isunflowerseeds.com" className="font-semibold text-amber-700 underline dark:text-amber-400">james@isunflowerseeds.com</a>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
