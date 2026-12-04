
import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Check,
  Database,
  GitBranch,
  Headphones,
  Workflow,
} from "lucide-react"

const siteUrl = "https://work-with-vega.vercel.app"
const pagePath = "/case-studies/crm-business-reporting"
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
    icon: Database,
  },
  {
    title: "Customer workflows",
    description:
      "Mapped customer lifecycle processes from initial inquiry through operational follow-up.",
    icon: Workflow,
  },
  {
    title: "Customer service systems",
    description:
      "Structured service and ticket management workflows to support organized issue tracking.",
    icon: Headphones,
  },
  {
    title: "Reporting & visibility",
    description:
      "Designed KPI dashboards, financial reporting frameworks, and management reporting structures.",
    icon: BarChart3,
  },
  {
    title: "Automation planning",
    description:
      "Developed workflow and automation plans to reduce repetitive handoffs between business processes.",
    icon: GitBranch,
  },
]

const responsibilities = [
  "Designed CRM architecture and customer workflows",
  "Mapped customer lifecycle processes",
  "Structured customer service and ticket workflows",
  "Developed operational process documentation",
  "Planned workflow automation",
  "Designed KPI reporting structures",
  "Developed financial reporting frameworks",
  "Supported implementation planning",
  "Improved operational reporting organization",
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

export default function CRMBusinessReportingCaseStudyPage() {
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
                ANONYMOUS CASE STUDY · CRM · REPORTING
              </p>

              <h1>
                CRM Architecture
                <br />
                <span className="gradient-text">
                  &amp; Business Reporting.
                </span>
              </h1>
            </div>

            <div>
              <p className="service-page-intro">
                A project example focused on CRM structure,
                customer workflows, service management,
                reporting frameworks, and automation planning.
                Client-identifying information has been omitted.
              </p>

              <div className="service-skills">
                <span>CRM Architecture</span>
                <span>Customer Workflows</span>
                <span>KPI Reporting</span>
                <span>Automation Planning</span>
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
                Connecting customer activity
                <br />
                <span className="muted-text">
                  with business visibility.
                </span>
              </h2>
            </div>

            <p className="section-description">
              The operating environment required a clearer way
              to manage customer workflows, coordinate service
              activities, and organize reporting information
              for business decision-making.
            </p>
          </div>

          <div className="cta-panel">
            <p className="eyebrow">THE PROJECT FOCUS</p>
            <h2>
              A structured CRM
              <br />
              <span className="gradient-text">
                built around the workflow.
              </span>
            </h2>

            <p>
              The work focused on designing CRM processes,
              mapping customer activity, organizing service
              workflows, and developing reporting frameworks.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / SOLUTION AREAS</p>
              <h2>
                Better customer processes.
                <br />
                <span className="muted-text">
                  Clearer operational reporting.
                </span>
              </h2>
            </div>

            <p className="section-description">
              My work combined CRM architecture, customer
              lifecycle mapping, service process design,
              reporting structures, and automation planning.
            </p>
          </div>

          <div className="services-grid">
            {focusAreas.map((area, index) => {
              const Icon = area.icon

              return (
                <article
                  key={area.title}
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
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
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
              <p className="eyebrow">03 / WORK PERFORMED</p>
              <h2>
                From CRM planning
                <br />
                <span className="muted-text">
                  to reporting architecture.
                </span>
              </h2>
            </div>

            <p className="section-description">
              Responsibilities included process mapping,
              CRM design, reporting framework development,
              customer service workflows, and documentation.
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
                A stronger foundation
                <br />
                <span className="muted-text">
                  for CRM-driven operations.
                </span>
              </h2>
            </div>

            <p className="section-description">
              The work established clearer CRM and reporting
              structures to support customer process management
              and operational visibility. Confidential details
              and client-specific metrics are omitted.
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
              <p className="eyebrow">05 / RELATED SERVICES</p>
              <h2>
                Design systems
                <br />
                <span className="muted-text">
                  around business decisions.
                </span>
              </h2>
            </div>

            <div>
              <p className="section-description">
                Explore how CRM implementation and reporting
                services can support more organized operations.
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
                  href="/services/reporting-analytics"
                  className="button button-outline"
                >
                  Reporting &amp; analytics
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
              Need clearer CRM
              <br />
              <span className="gradient-text">
                and reporting workflows?
              </span>
            </h2>

            <p>
              I help businesses design CRM structures,
              organize customer workflows, and build
              reporting frameworks around their operations.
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
v
