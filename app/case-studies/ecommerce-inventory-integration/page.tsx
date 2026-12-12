import type { Metadata } from "next"
import { CaseStudyDetail } from "@/components/case-study-detail"
import { inventoryIntegration as card } from "@/lib/operations-case-studies"

const siteUrl = "https://work-with-vega.vercel.app"
const pagePath = card.href
const pageUrl = `${siteUrl}${pagePath}`

export const metadata: Metadata = {
  title: "E-commerce & Inventory Integration | Case Study",
  description:
    "An anonymous case study about inventory workflows, e-commerce data synchronization, business systems integration, and process automation.",
  alternates: {
    canonical: pagePath,
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: "E-commerce & Inventory Integration | Vega Morada",
    description:
      "An anonymous project example covering inventory processes, product data coordination, systems integration, and operational workflows.",
    siteName: "Vega Morada",
  },
}

const solutionAreas = [
  {
    title: "Inventory workflow design",
    description:
      "Designed inventory and product management workflows around operational requirements.",
  },
  {
    title: "Product data coordination",
    description:
      "Developed an approach for keeping product information more consistent between connected systems.",
  },
  {
    title: "Workflow automation",
    description:
      "Structured automation scenarios to reduce repetitive manual steps in product and operational processes.",
  },
  {
    title: "Centralized operations",
    description:
      "Organized product and order management processes to support more consistent daily operations.",
  },
  {
    title: "Process documentation",
    description:
      "Created workflow maps, operational procedures, and supporting documentation.",
  },
  {
    title: "Systems integration",
    description:
      "Planned connected workflows between e-commerce, inventory, and operational applications.",
  },
]

const outcomes = [
  "More consistent product data management",
  "Reduced reliance on repetitive manual entry",
  "Clearer coordination between connected systems",
  "More repeatable inventory and order workflows",
  "Better documented operational processes",
]

const caseStudySchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${pageUrl}#article`,
  headline:
    "E-commerce & Inventory Integration — Anonymous Case Study",
  description:
    "An anonymous project example covering inventory workflows, product data coordination, automation, and systems integration.",
  url: pageUrl,
  mainEntityOfPage: pageUrl,
  author: {
    "@type": "Person",
    "@id": `${siteUrl}/#vega-morada`,
    name: "Vega Morada",
    url: siteUrl,
  },
}

export default function OperationsCaseStudyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudySchema).replace(/</g, "\\u003c"),
        }}
      />
      <CaseStudyDetail study={{
        title: card.title,
        status: card.label,
        summary: card.summary,
        tools: card.tags,
        challenge: "Product and order information moved between e-commerce, inventory, and operational tools. Repetitive manual steps made it harder to keep information consistent.",
        role: "I mapped product and order processes, designed synchronization and automation workflows, and documented how connected systems should support daily work and reporting.",
        flowTitle: "Integration approach",
        flow: [
          ["Map product and order data", "Trace how product, inventory, and order records move between applications and identify where information needs to stay aligned."],
          ["Design synchronization workflows", "Define how connected applications should exchange updates and where automation can replace repetitive manual steps."],
          ["Document the operating process", "Create workflow maps and procedures for routine inventory and order handling, including how the team organizes data for reporting."],
        ],
        highlights: solutionAreas.map(({ title, description }) => [title, description]),
        outcome: outcomes,
        relatedServices: [
          ["Systems integration", "/services/systems-integration"],
          ["Process automation", "/services/business-process-automation"],
        ],
      }} />
    </>
  )
}
