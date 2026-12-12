import Link from "next/link"
import { ToolLogo } from "@/components/tool-logo"
import { ArrowUpRight } from "lucide-react"
import { operationsCaseStudies } from "@/lib/operations-case-studies"
import { marketingCaseStudies } from "@/lib/marketing-case-studies"

const caseStudies = [
  ...marketingCaseStudies.map((study) => ({
    title: study.title,
    label: study.status,
    summary: study.summary,
    tags: study.tools,
    href: `/case-studies/${study.slug}`,
  })),
  ...operationsCaseStudies,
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
                    <li className="project-tag" key={tag}>
                      <ToolLogo tool={tag} size={13} />
                      {tag}
                    </li>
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
