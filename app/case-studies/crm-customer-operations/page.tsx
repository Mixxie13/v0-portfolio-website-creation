import type { Metadata } from "next"
import { CaseStudyDetail } from "@/components/case-study-detail"
import { customerOperations as card } from "@/lib/operations-case-studies"

const siteUrl = "https://work-with-vega.vercel.app"
const pagePath = card.href
const pageUrl = `${siteUrl}${pagePath}`

export const metadata: Metadata = {
  title: "CRM & Customer Operations | Project Case Study",
  description:
    "An anonymous portfolio case study exploring CRM administration, customer onboarding, operational workflows, documentation, and process coordination.",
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
    title: "CRM & Customer Operations | Vega Morada",
    description:
      "An anonymous project example covering CRM administration, customer operations, workflow coordination, and process documentation.",
    url: pageUrl,
    type: "article",
  },
}

const capabilities = [
  {
    title: "CRM administration",
    description:
      "Supported the organization of customer information, account activity, and follow-up processes within CRM workflows.",
  },
  {
    title: "Customer onboarding",
    description:
      "Coordinated onboarding activities, customer communication, account setup, and operational handoffs.",
  },
  {
    title: "Operational workflows",
    description:
      "Structured recurring activities so teams could manage responsibilities and customer processes more consistently.",
  },
  {
    title: "Process coordination",
    description:
      "Supported administrative and compliance-related workflows, including documentation and follow-up tracking.",
  },
  {
    title: "Documentation",
    description:
      "Developed standard operating procedures and process documentation for repeatable operational tasks.",
  },
  {
    title: "Systems support",
    description:
      "Assisted with planning and coordination for business systems and operational technology initiatives.",
  },
]

const outcomes = [
  "Clearer customer onboarding workflows",
  "More consistent operational documentation",
  "Better coordination of recurring activities",
  "Improved visibility into customer follow-ups",
  "More structured cross-functional processes",
]

const caseStudySchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${pageUrl}#article`,
  headline: "CRM & Customer Operations — Anonymous Case Study",
  description:
    "An anonymous project example covering CRM administration, onboarding, operational coordination, and documentation.",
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
        challenge: "Customer onboarding, account changes, and follow-ups involved multiple handoffs. The team needed consistent procedures and clear ownership for recurring work.",
        role: "I maintained CRM records, coordinated customers and internal teams, supported billing and compliance-related administration, and documented how the work moved between people and systems.",
        flowTitle: "Customer operations workflow",
        flow: [
          ["Maintain customer records", "Organize contact and account activity in the CRM so the team can track responsibilities and follow-ups."],
          ["Coordinate onboarding and handoffs", "Communicate with customers, support account setup, and coordinate the next steps with the people responsible."],
          ["Document recurring work", "Write procedures for routine tasks and capture follow-up responsibilities so work can be repeated consistently."],
        ],
        highlights: capabilities.map(({ title, description }) => [title, description]),
        outcome: outcomes,
        relatedServices: [
          ["CRM implementation", "/services/crm-implementation"],
          ["Operations consulting", "/services/workflow-operations-consulting"],
        ],
      }} />
    </>
  )
}
