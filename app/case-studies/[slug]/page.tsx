import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { marketingCaseStudies } from "@/lib/marketing-case-studies"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return marketingCaseStudies.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = marketingCaseStudies.find((project) => project.slug === slug)
  if (!study) notFound()

  const canonical = `/case-studies/${study.slug}`
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical },
    openGraph: { title: study.title, description: study.summary, url: canonical, type: "article" },
  }
}

export default async function MarketingCaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = marketingCaseStudies.find((project) => project.slug === slug)
  if (!study) notFound()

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
              <ul className="service-platform-tags" aria-label="Technology stack">
                {study.tools.map((tool) => <li key={tool}><span>{tool}</span></li>)}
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
            {study.highlights.map(([title, description]) => (
              <article className="service-detail-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="service-section-heading mt-12 mb-0">
            <h2>Project status</h2>
            <p>{study.outcome}</p>
          </div>
        </div>
      </section>
    </main>
  )
}
