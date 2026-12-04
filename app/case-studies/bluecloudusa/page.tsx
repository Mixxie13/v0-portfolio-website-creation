
import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  Database,
  FileText,
  Settings2,
  Users,
  Workflow,
} from "lucide-react"

const siteUrl = "https://work-with-vega.vercel.app"
const pagePath = "/case-studies/crm-customer-operations"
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
    icon: Database,
  },
  {
    title: "Customer onboarding",
    description:
      "Coordinated onboarding activities, customer communication, account setup, and operational handoffs.",
    icon: Users,
  },
  {
    title: "Operational workflows",
    description:
      "Structured recurring activities so teams could manage responsibilities and customer processes more consistently.",
    icon: Workflow,
  },
  {
    title: "Process coordination",
    description:
      "Supported administrative and compliance-related workflows, including documentation and follow-up tracking.",
    icon: ClipboardCheck,
  },
  {
    title: "Documentation",
    description:
      "Developed standard operating procedures and process documentation for repeatable operational tasks.",
    icon: FileText,
  },
  {
    title: "Systems support",
    description:
      "Assisted with planning and coordination for business systems and operational technology initiatives.",
    icon: Settings2,
  },
]

const responsibilities = [
  "CRM administration and customer record management",
  "Customer onboarding and account coordination",
  "Operational workflow tracking",
  "Internal team and stakeholder communication",
  "Administrative and process coordination",
  "Billing-related operational support",
  "Standard operating procedure development",
  "Customer follow-up management",
  "Business systems planning and documentation",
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

export default function CRMCustomerOperationsCaseStudyPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudySchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <section className="section">
        <div className="site-container">
          <Link href="/#case-studies" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to case studies
          </Link>

          <div className="service-page-hero">
            <div>
              <p className="eyebrow">
                ANONYMOUS CASE STUDY · CRM · OPERATIONS
              </p>

              <h1>
                CRM &amp; Customer
                <br />
                <span className="gradient-text">
                  Operations.
                </span>
              </h1>
            </div>

            <div>
              <p className="service-page-intro">
                An example of my work supporting customer operations,
                CRM administration, onboarding coordination,
                operational processes, and business documentation.
                Client-identifying information has been omitted.
              </p>

              <div className="service-skills">
                <span>CRM Administration</span>
                <span>Customer Onboarding</span>
                <span>Operations</span>
                <span>Process Documentation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / BUSINESS CHALLENGE</p>
              <h2>
                Making everyday operations
                <br />
                <span className="muted-text">
                  easier to coordinate.
                </span>
              </h2>
            </div>

            <p className="section-description">
              Customer-facing operations involved multiple activities,
              including onboarding, account administration, follow-ups,
              internal coordination, and documentation. The work
              required consistent processes and clear ownership
              across recurring tasks.
            </p>
          </div>

          <div className="cta-panel">
            <p className="eyebrow">THE OPERATING ENVIRONMENT</p>
            <h2>
              Connected workflows
              <br />
              <span className="gradient-text">
                across people and systems.
              </span>
            </h2>
            <p>
              The focus was on coordinating customer information,
              operational responsibilities, communication, and
              documentation through structured business processes.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / WORK PERFORMED</p>
              <h2>
                Practical support
                <br />
                <span className="muted-text">
                  for repeatable operations.
                </span>
              </h2>
            </div>

            <p className="section-description">
              My responsibilities combined CRM administration,
              onboarding coordination, customer communication,
              process tracking, and operational documentation.
            </p>
          </div>

          <div className="services-grid">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon

              return (
                <article
                  key={capability.title}
                  className="service-card"
                >
                  <div className="service-card-top">
                    <span className="service-icon">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="service-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div>
                    <h3>{capability.title}</h3>
                    <p>{capability.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / PROCESS APPROACH</p>
              <h2>
                Turning recurring work
                <br />
                <span className="muted-text">
                  into structured workflows.
                </span>
              </h2>
            </div>

            <p className="section-description">
              The approach centered on documenting responsibilities,
              maintaining CRM records, coordinating customer activities,
              and creating more consistent procedures for operational
              work.
            </p>
          </div>

          <div className="scope-grid">
            {responsibilities.map((item) => (
              <div key={item} className="scope-item">
                <Check size={16} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">04 / PROJECT OUTCOMES</p>
              <h2>
                A more organized
                <br />
                <span className="muted-text">
                  operating environment.
                </span>
              </h2>
            </div>

            <p className="section-description">
              The work supported more consistent customer processes,
              operational coordination, and documentation.
              These outcomes are presented qualitatively without
              disclosing confidential client information.
            </p>
          </div>

          <div className="scope-grid">
            {outcomes.map((outcome) => (
              <div key={outcome} className="scope-item">
                <Check size={16} aria-hidden="true" />
                <span>{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">05 / RELATED EXPERTISE</p>
              <h2>
                Better processes.
                <br />
                <span className="muted-text">
                  Stronger business systems.
                </span>
              </h2>
            </div>

            <div>
              <p className="section-description">
                This work reflects my experience with CRM workflows,
                operational process improvement, and business systems
                coordination.
              </p>

              <div className="hero-actions">
                <Link
                  href="/services/crm-implementation"
                  className="button"
                >
                  CRM implementation
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/services/workflow-operations-consulting"
                  className="button button-outline"
                >
                  Operations consulting
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="cta-panel">
            <p className="eyebrow">WORK WITH VEGA</p>
            <h2>
              Need more organized
              <br />
              <span className="gradient-text">
                customer operations?
              </span>
            </h2>

            <p>
              I help businesses structure CRM processes,
              onboarding workflows, documentation, and
              operational systems.
            </p>

            <div className="hero-actions">
              <Link href="/#contact" className="button">
                Discuss your project
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>

              <Link
                href="/#case-studies"
                className="button button-outline"
              >
                More case studies
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
