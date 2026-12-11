import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { marketingCaseStudies } from "@/lib/marketing-case-studies"

const caseStudies = [
  ...marketingCaseStudies.map((study) => ({
    title: study.title,
    label: study.status,
    summary: study.summary,
    tags: study.tools,
    href: `/case-studies/${study.slug}`,
  })),
  {
    title: "CRM & Customer Operations",
    label: "CRM administration",
    summary: "Managed customer records and onboarding, coordinated account handoffs, and documented recurring operational processes.",
    tags: ["CRM Administration", "Customer Onboarding", "Account Management", "SOPs"],
    href: "/case-studies/crm-customer-operations",
  },
  {
    title: "E-commerce & Inventory Integration",
    label: "Systems integration",
    summary: "Mapped how product, inventory, and order data moves between systems and designed workflows to keep records aligned.",
    tags: ["Zoho", "WooCommerce", "Make.com", "Inventory Management"],
    href: "/case-studies/ecommerce-inventory-integration",
  },
  {
    title: "CRM Architecture & Business Reporting",
    label: "CRM design and analytics",
    summary: "Designed CRM and service workflows and planned KPI reporting around customer activity, tickets, and day-to-day operations.",
    tags: ["Zoho Flow", "Make.com", "Service Workflows", "KPI Reporting"],
    href: "/case-studies/crm-business-reporting",
  },
]

export function Experience() {
  return (
    <section
      id="case-studies"
      className="section-space case-studies-section"
      aria-labelledby="case-studies-heading"
    >
      <div className="site-container">
        <div className="text-center mb-16">
          <h2
            id="case-studies-heading"
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Case studies
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Selected work across CRM, automation, systems integration, and reporting.
            Client identities are withheld for confidentiality.
          </p>
        </div>

        <div className="service-platform-grid">
          {caseStudies.map(({ title, label, summary, tags, href }) => (
            <Link
              key={href}
              href={href}
              className="service-case-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <div>
                <span className="service-card-label">{label}</span>
                <h3>{title}</h3>
                <p>{summary}</p>
                <ul className="project-tags" aria-label="Tools and workflows">
                  {tags.map((tag) => (
                    <li className="project-tag" key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <span className="service-card-link">
                Read case study
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
