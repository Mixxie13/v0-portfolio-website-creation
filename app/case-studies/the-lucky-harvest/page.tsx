
import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Database,
  GitBranch,
  Network,
  Package,
  RefreshCw,
  Workflow,
} from "lucide-react"

const siteUrl = "https://work-with-vega.vercel.app"
const pagePath = "/case-studies/ecommerce-inventory-integration"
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
    icon: Package,
  },
  {
    title: "Product data coordination",
    description:
      "Developed an approach for keeping product information more consistent between connected systems.",
    icon: RefreshCw,
  },
  {
    title: "Workflow automation",
    description:
      "Structured automation scenarios to reduce repetitive manual steps in product and operational processes.",
    icon: Workflow,
  },
  {
    title: "Centralized operations",
    description:
      "Organized product and order management processes to support more consistent daily operations.",
    icon: Database,
  },
  {
    title: "Process documentation",
    description:
      "Created workflow maps, operational procedures, and supporting documentation.",
    icon: GitBranch,
  },
  {
    title: "Systems integration",
    description:
      "Planned connected workflows between e-commerce, inventory, and operational applications.",
    icon: Network,
  },
]

const responsibilities = [
  "Designed inventory and product management workflows",
  "Developed a product data synchronization strategy",
  "Structured workflow automation scenarios",
  "Mapped product and order processes",
  "Created operational process documentation",
  "Supported data organization and reporting structures",
  "Coordinated connected system workflows",
  "Designed repeatable operational procedures",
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

export default function EcommerceInventoryIntegrationPage() {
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
                ANONYMOUS CASE STUDY · INTEGRATION · OPERATIONS
              </p>

              <h1>
                E-commerce &amp;
                <br />
                <span className="gradient-text">
                  Inventory Integration.
                </span>
              </h1>
            </div>

            <div>
              <p className="service-page-intro">
                A project example focused on inventory workflows,
                product data coordination, business systems
                integration, and operational process design.
                Client-identifying information has been omitted.
              </p>

              <div className="service-skills">
                <span>Inventory Systems</span>
                <span>E-commerce</span>
                <span>Data Synchronization</span>
                <span>Workflow Automation</span>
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
                Product information
                <br />
                <span className="muted-text">
                  across disconnected systems.
                </span>
              </h2>
            </div>

            <p className="section-description">
              Product and order processes required coordination
              between e-commerce, inventory, and operational tools.
              The challenge was to create more consistent information
              flows and reduce manual process friction.
            </p>
          </div>

          <div className="cta-panel">
            <p className="eyebrow">THE PROJECT FOCUS</p>
            <h2>
              Connected product data.
              <br />
              <span className="gradient-text">
                More structured operations.
              </span>
            </h2>

            <p>
              The work focused on organizing product information,
              designing synchronization processes, and creating
              repeatable workflows across the operating environment.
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
                Design the workflows
                <br />
                <span className="muted-text">
                  around connected data.
                </span>
              </h2>
            </div>

            <p className="section-description">
              My work covered inventory process design,
              product data synchronization planning,
              automation scenarios, and operational
              workflow documentation.
            </p>
          </div>

          <div className="services-grid">
            {solutionAreas.map((area, index) => {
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
              <p className="eyebrow">03 / IMPLEMENTATION APPROACH</p>
              <h2>
                From process mapping
                <br />
                <span className="muted-text">
                  to connected workflows.
                </span>
              </h2>
            </div>

            <p className="section-description">
              The project involved examining how product data,
              inventory information, and operational activities
              moved between systems, then designing processes
              to make those connections clearer.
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
                More consistent data.
                <br />
                <span className="muted-text">
                  More repeatable processes.
                </span>
              </h2>
            </div>

            <p className="section-description">
              The work supported improved product data
              coordination, reduced manual process effort,
              and a more structured operational foundation.
              Specific client details and metrics are omitted.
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
                Connecting systems
                <br />
                <span className="muted-text">
                  around real workflows.
                </span>
              </h2>
            </div>

            <div>
              <p className="section-description">
                Explore how I approach integration,
                automation, and business process design.
              </p>

              <div className="hero-actions">
                <Link
                  href="/services/systems-integration"
                  className="button"
                >
                  Systems integration
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/services/business-process-automation"
                  className="button button-outline"
                >
                  Process automation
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
              Need better connections
              <br />
              <span className="gradient-text">
                between your systems?
              </span>
            </h2>

            <p>
              I help businesses design integrations,
              automate workflows, and organize the movement
              of information between their tools.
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
