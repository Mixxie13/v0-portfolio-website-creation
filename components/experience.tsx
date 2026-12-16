import Link from "next/link"
import Image from "next/image"
import { ToolLogo } from "@/components/tool-logo"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { operationsCaseStudies } from "@/lib/operations-case-studies"
import { marketingCaseStudies } from "@/lib/marketing-case-studies"

type CaseCard = {
  title: string
  label: string
  summary: string
  tags: readonly string[]
  href: string
  thumbnail?: string
}

const featured: CaseCard[] = [
  {
    title: "Syncing inventory with an online store",
    label: "Client work · Systems integration",
    summary: "In a controlled test, a stock or price change in Zoho Inventory updated the matching WooCommerce variation automatically. No one had to enter the same change in the store.",
    tags: ["Zoho Inventory", "Make.com", "WooCommerce"],
    href: "/case-studies/ecommerce-inventory-integration",
    thumbnail: "/projects/zoho-to-woocommerce-product-creation.png",
  },
  {
    title: "Connecting payment to HubSpot onboarding",
    label: "Client work · In progress",
    summary: "In a controlled test, a HubSpot payment triggered the welcome email automatically. A separate test confirmed that the onboarding form could be submitted. Later campaign stages are still being tested.",
    tags: ["HubSpot", "Customer Onboarding", "Workflow Automation"],
    href: "/case-studies/brand-partnership-onboarding",
    thumbnail: "/projects/hubspot-onboarding-editor.png",
  },
  {
    title: "Lumière: Consultation Intake in GoHighLevel",
    label: "Portfolio demo · Fictional studio",
    summary: "A controlled test confirmed that the branded acknowledgment rendered in Gmail with the correct first-name greeting. This was a fictional demo, not a live client workflow.",
    tags: ["GoHighLevel", "Lead Capture", "Workflow Automation"],
    href: "/case-studies/lumiere-gohighlevel",
    thumbnail: "/projects/lumiere-email.png",
  },
]

const featuredHrefs = new Set(featured.map(({ href }) => href))
const otherStudies: CaseCard[] = [
  ...marketingCaseStudies.map((study) => ({
    title: study.title,
    label: study.status,
    summary: study.summary,
    tags: study.tools,
    href: `/case-studies/${study.slug}`,
  })),
  ...operationsCaseStudies,
].filter(({ href }) => !featuredHrefs.has(href))

function CaseStudyCard({ title, label, summary, tags, href, thumbnail }: CaseCard) {
  return (
    <Link
      href={href}
      className="service-case-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div>
        {thumbnail && (
          <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src={thumbnail}
              alt=""
              fill
              sizes="(max-width: 767px) 90vw, (max-width: 1023px) 44vw, 30vw"
              className="object-contain"
            />
          </div>
        )}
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
  )
}

export function Experience() {
  return (
    <section id="case-studies" className="section-space case-studies-section" aria-labelledby="case-studies-heading">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2 id="case-studies-heading">What changed<br /><span className="gradient-text">and how I verified it.</span></h2>
          </div>
          <p>Two client examples and one hands-on demo. Client identities are withheld for confidentiality.</p>
        </div>
        <div className="service-platform-grid">
          {featured.map((study) => <CaseStudyCard key={study.href} {...study} />)}
        </div>
        <details className="group mt-6 rounded-xl border border-border bg-card p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
            More case studies <ChevronDown size={18} aria-hidden="true" className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="service-platform-grid mt-6">
            {otherStudies.map((study) => <CaseStudyCard key={study.href} {...study} />)}
          </div>
        </details>
      </div>
    </section>
  )
}
