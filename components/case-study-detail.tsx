import type { ReactNode } from "react"
import Link from "next/link"
import { ToolLogo } from "@/components/tool-logo"
import { ArrowLeft } from "lucide-react"

type CaseStudy = {
  title: string
  status: string
  summary: string
  tools: readonly string[]
  challenge: string
  role: string
  flowTitle: string
  flow: readonly (readonly [title: string, description: string])[]
  highlights: readonly (readonly [title: string, description: string, relatedService?: readonly [label: string, href: string]])[]
  outcome: string | readonly string[]
  relatedServices?: readonly (readonly [label: string, href: string])[]
}

export function CaseStudyDetail({ study, children }: { study: CaseStudy; children?: ReactNode }) {
  return (
    <main className="service-page">
      <section className="service-page-hero">
        <div className="site-container">
          <Link href="/#case-studies" className="service-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            All case studies
          </Link>
          <div className="service-hero-grid">
            <div className="service-hero-title">
              <p className="eyebrow">{study.status}</p>
              <h1>{study.title}</h1>
            </div>
            <div className="service-hero-copy">
              <p>{study.summary}</p>
              <ul className="service-platform-tags" aria-label="Tools and workflows">
                {study.tools.map((tool) => (
                  <li key={tool}>
                    <span><ToolLogo tool={tool} />{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="service-page-section" aria-labelledby="project-scope">
        <div className="site-container">
          <div className="service-section-heading">
            <h2 id="project-scope">Challenge and scope</h2>
            <p>{study.challenge}</p>
            <p>{study.role}</p>
          </div>

          <h2 className="mb-6 text-2xl font-semibold" id="project-flow">{study.flowTitle}</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-labelledby="project-flow">
            {study.flow.map(([title, description], index) => (
              <li className="rounded-xl border border-border bg-card p-6" key={title}>
                <div className="flex items-start gap-3">
                  <span aria-hidden="true" className="font-mono text-sm text-accent">{index + 1}.</span>
                  <h3 className="font-semibold">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-page-section service-page-section-alt" aria-labelledby="project-implementation">
        <div className="site-container">
          <div className="service-section-heading">
            <h2 id="project-implementation">Implementation highlights</h2>
          </div>
          <div className="service-capability-grid">
            {study.highlights.map(([title, description, relatedService]) => (
              <article className="service-detail-card" key={title}>
                <h3>{title}</h3>
                <p>
                  {description}
                  {relatedService && (
                    <> Learn more about my <Link href={relatedService[1]} className="font-medium text-accent underline underline-offset-4">{relatedService[0]}</Link> services.</>
                  )}
                </p>
              </article>
            ))}
          </div>
          <div className="service-section-heading mt-12 mb-0">
            <h2>{typeof study.outcome === "string" ? "Project status" : "Project outcomes"}</h2>
            {typeof study.outcome === "string" ? (
              <p>{study.outcome}</p>
            ) : (
              <ul className="mt-6 list-disc space-y-2 pl-5 text-muted-foreground">
                {study.outcome.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            )}
            {study.relatedServices && (
              <div className="mt-8 flex flex-wrap gap-3">
                {study.relatedServices.map(([label, href]) => (
                  <Link key={href} href={href} className="button button-outline">{label}</Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      {children}
    </main>
  )
}
