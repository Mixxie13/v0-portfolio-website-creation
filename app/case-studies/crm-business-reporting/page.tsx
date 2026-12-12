import type { Metadata } from "next"
import { CaseStudyDetail } from "@/components/case-study-detail"
import { businessReporting as card } from "@/lib/operations-case-studies"

const siteUrl = "https://work-with-vega.vercel.app"
const pagePath = card.href
const pageUrl = `${siteUrl}${pagePath}`

export const metadata: Metadata = {
  title: "CRM Architecture & Business Reporting | Case Study",
  description:
    "An anonymous case study exploring CRM architecture, customer workflows, service processes, business reporting, and automation planning.",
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
    title: "CRM Architecture & Business Reporting | Vega Morada",
    description:
      "An anonymous CRM and reporting project covering customer workflows, service systems, KPI dashboards, and automation planning.",
    url: pageUrl,
    type: "article",
  },
}

const focusAreas = [
  {
    title: "CRM architecture",
    description:
      "Designed CRM structures around customer records, pipeline activity, and operational requirements.",
  },
  {
    title: "Customer workflows",
    description:
      "Mapped customer lifecycle processes from initial inquiry through operational follow-up.",
  },
  {
    title: "Customer service systems",
    description:
      "Structured service and ticket management workflows to support organized issue tracking.",
  },
  {
    title: "Reporting & visibility",
    description:
      "Designed KPI dashboards, financial reporting frameworks, and management reporting structures.",
  },
  {
    title: "Automation planning",
    description:
      "Developed workflow and automation plans to reduce repetitive handoffs between business processes.",
  },
]

const outcomes = [
  "A clearer CRM implementation framework",
  "More structured customer lifecycle processes",
  "Improved reporting visibility",
  "Better organized service workflows",
  "A stronger foundation for automation",
]

const caseStudySchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${pageUrl}#article`,
  headline:
    "CRM Architecture & Business Reporting — Anonymous Case Study",
  description:
    "An anonymous project example covering CRM architecture, customer workflows, service systems, reporting, and automation planning.",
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
        challenge: "The operating team needed a clearer way to manage customer activity, coordinate service work, and organize the information used in business decisions.",
        role: "I designed CRM structures, mapped customer and ticket workflows, developed KPI and financial reporting frameworks, and documented the requirements for implementation and automation.",
        flowTitle: "CRM and reporting design",
        flow: [
          ["Map the customer lifecycle", "Trace customer activity from initial inquiry through operational follow-up and define the records and pipeline activity the CRM needs to support."],
          ["Structure service and ticket workflows", "Define how service requests are tracked and document the handoffs that could benefit from automation."],
          ["Design reporting frameworks", "Specify KPI dashboards, financial reporting, and management views around the information teams need to monitor."],
        ],
        highlights: focusAreas.map(({ title, description }) => [title, description]),
        outcome: outcomes,
        relatedServices: [
          ["CRM implementation", "/services/crm-implementation"],
          ["Reporting & analytics", "/services/reporting-analytics"],
        ],
      }} />
    </>
  )
}
