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
        challenge: "Lead follow-up, job progress, service requests, and financial reporting needed to fit into a common operating process. The team needed to know where a customer stood, who owned the next action, and what the underlying records could reliably tell management.",
        role: "I led CRM implementation planning and designed the lead-to-job workflow in Zoho CRM. I structured the service tracking approach in Zoho Desk, planned automation using Zoho Flow and Make.com, and developed KPI and financial reporting frameworks.",
        flowTitle: "CRM and reporting design",
        flow: [
          [
            "Map the lead-to-job lifecycle",
            "Trace an inquiry through qualification, follow-up, and job completion. Identify the points where responsibility changes and where a record needs to carry context forward.",
          ],
          [
            "Define CRM records and stages",
            "Design the Zoho CRM structure around customer information and pipeline activity. Give each stage a clear operational meaning so teams know when to update it and what happens next.",
          ],
          [
            "Structure ticket handling",
            "Design how service requests should be tracked in Zoho Desk. Capture ownership, follow-up, and escalation requirements so issues can be handled alongside the wider customer relationship.",
          ],
          [
            "Plan workflow automation",
            "Identify repeated handoffs that could benefit from automation. Map where Zoho Flow and Make.com could pass information between tools and where a team member still needs to make a decision.",
          ],
          [
            "Build the reporting framework",
            "Define which pipeline, service, and financial information management needs. Organize KPI dashboards and financial views around the records that feed them.",
          ],
          [
            "Document the implementation plan",
            "Record the CRM structure, workflow decisions, reporting requirements, and expected handoffs. Give the team a reference for implementation and future automation work.",
          ],
        ],
        highlights: [
          [
            "CRM and service architecture",
            "The design linked lead and job stages to the team’s day-to-day handoffs. The service component defined how tickets should be tracked, assigned, and escalated when further action was needed.",
          ],
          [
            "Automation planning",
            "I mapped work suitable for Zoho Flow and Make.com, with particular attention to transitions between the CRM and other processes. This gave implementation a record of what should trigger each handoff and where manual review belongs.",
          ],
          [
            "KPI and financial reporting",
            "I developed reporting structures for pipeline activity, operational performance, and financial oversight. The design connected management views to the underlying records the team would maintain.",
          ],
        ],
        outcome: outcomes,
        relatedServices: [
          ["CRM implementation", "/services/crm-implementation"],
          ["Reporting & analytics", "/services/reporting-analytics"],
        ],
      }} />
    </>
  )
}
