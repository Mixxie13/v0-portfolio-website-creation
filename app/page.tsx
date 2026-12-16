import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { TrustedTechnologies } from "@/components/trusted-technologies"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { WhyHireMe } from "@/components/why-hire-me"
import { FAQ } from "@/components/faq"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

const description = "Vega Morada helps sales and operations teams clean up CRM data, automate follow-ups and onboarding, and connect HubSpot, Zoho, and GoHighLevel to the tools they already use."

export const metadata: Metadata = {
  description,
  openGraph: {
    type: "website",
    url: "/",
    title: "Vega Morada | CRM Specialist & Automation Consultant",
    description,
    siteName: "Vega Morada",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: "/opengraph-image", alt: "Vega Morada, CRM specialist and automation consultant" }],
    title: "Vega Morada | CRM Specialist & Automation Consultant",
    description,
  },
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <Hero />
        <Experience />
        <Services />
        <TrustedTechnologies />
        <About />
        <Projects />
        <WhyHireMe />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
