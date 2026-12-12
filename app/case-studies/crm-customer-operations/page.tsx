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
        challenge: "New customer accounts moved through setup, verification, billing, and follow-up, with different teams responsible for each part. When the next action was unclear, someone had to reconstruct the account history before responding to the customer. A payment-method migration added another set of customer communications and verification tasks to coordinate.",
        role: "I used Zoho CRM to maintain account context and Zoho Projects to coordinate operational work. My responsibilities covered onboarding and activation, customer communications, billing inquiries, migration support, and administrative tracking. I documented recurring procedures so colleagues could pick up the work and know what to do next.",
        flowTitle: "Customer operations workflow",
        flow: [
          [
            "Establish the customer record",
            "Organize customer and account information in Zoho CRM. Keep the contact history and outstanding follow-ups available to the people handling the account.",
          ],
          [
            "Coordinate account setup",
            "Guide customers through the information and verification needed for setup. Keep track of missing items and coordinate the internal handoff before activation.",
          ],
          [
            "Assign work and track handoffs",
            "Use Zoho Projects to track operational tasks that extend beyond the CRM record. Keep the next action visible when an issue moves between teams.",
          ],
          [
            "Support the payments transition",
            "Coordinate communications and verification for the ACH migration. Investigate billing questions and follow up on outstanding customer actions with the appropriate team.",
          ],
          [
            "Track exceptions and submissions",
            "Record the state of administrative and compliance-related submissions, including revisions or approvals still pending. Coordinate escalations when a customer or vendor issue needs input from another team.",
          ],
          [
            "Document repeatable procedures",
            "Turn recurring onboarding, billing, and follow-up activities into written procedures. Capture what information is needed at each handoff and where colleagues can check progress.",
          ],
        ],
        highlights: [
          [
            "CRM records and task ownership",
            "Zoho CRM held the account history, while Zoho Projects provided a place to coordinate operational tasks. That division let the team follow the customer’s situation and see which work still needed an owner.",
          ],
          [
            "Customer communication and billing support",
            "I coordinated customer updates through onboarding and the payment-method transition. For billing inquiries, I gathered the account context, brought in the relevant team, and kept the follow-up visible.",
          ],
          [
            "Documentation and systems planning",
            "I wrote procedures for recurring operations and supported planning for voice automation. The documentation captured the steps and handoffs the team needed to understand before deciding which parts to automate.",
          ],
        ],
        outcome: outcomes,
        relatedServices: [
          ["CRM implementation", "/services/crm-implementation"],
          ["Operations consulting", "/services/workflow-operations-consulting"],
        ],
      }} />
    </>
  )
}
