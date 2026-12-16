'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ToolLogo } from '@/components/tool-logo'
import { ArrowDownRight, ArrowUpRight, ChevronDown, Workflow } from 'lucide-react'
import { categories } from '@/lib/portfolio-projects'

export function Projects() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const allProjects = categories.flatMap((category) => category.projects)

  const activeCategoryData = categories.find(
    (category) => category.label === activeCategory
  )

  const projects =
    activeCategory === 'All'
      ? allProjects
      : activeCategoryData?.projects ?? []

  const filters = [
    {
      label: 'All',
      count: allProjects.length,
    },
    ...categories.map((category) => ({
      label: category.label,
      count: category.projects.length,
    })),
  ]

  const activeBlurb =
    activeCategory === 'All'
      ? 'Explore my full collection of CRM implementations, business integrations, and AI automation workflows.'
      : activeCategoryData?.blurb ?? ''

  return (
    <section
      id="projects"
      className="section-space projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="site-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / PROJECT LIBRARY</p>

            <h2 id="projects-heading">
              From idea to
              <br />
              <span className="gradient-text">working workflow.</span>
            </h2>
          </div>

          <p>
            A closer look at the CRM implementations, integrations, and AI
            automation systems I’ve built. Select a project to explore the
            implementation.
          </p>
        </div>



        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects by platform"
        >
          {filters.map((filter) => {
            const isActive = activeCategory === filter.label

            return (
              <button
                type="button"
                key={filter.label}
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(filter.label)
                  setSelectedIndex(null)
                }}
                className={`project-filter ${
                  isActive ? 'filter-active' : ''
                }`}
              >
                {filter.label}
                <span>{filter.count}</span>
              </button>
            )
          })}
        </div>

        <p
          className="project-category-description"
          aria-live="polite"
        >
          {activeBlurb}
        </p>

        {activeCategoryData?.caseStudyHref && (
          <Link href={activeCategoryData.caseStudyHref} className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
            Explore the full Lumière case study
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        )}

        <div className="project-grid">
          {projects.map((project, index) => {
            const isExpanded = selectedIndex === index
            const detailsId = `project-details-${activeCategory
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')}-${index}`

            return (
              <article
                key={`${activeCategory}-${project.title}`}
                className={`project-card ${
                  isExpanded ? 'project-active' : ''
                }`}
              >
                {project.image && project.companionImage ? (
                  <div className="project-image grid grid-cols-2 gap-1">
                    <div className="relative min-w-0 overflow-hidden bg-[#f5efe6]">
                      <Image
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        fill
                        sizes="(max-width: 767px) 50vw, 25vw"
                        className="object-cover"
                        style={{ objectPosition: "top" }}
                      />
                    </div>
                    <div className="relative min-w-0 overflow-hidden bg-[#f5efe6]">
                      <Image
                        src={project.companionImage.src}
                        alt={project.companionImage.alt}
                        fill
                        sizes="(max-width: 767px) 50vw, 25vw"
                        className="object-cover"
                        style={{ objectPosition: "top" }}
                      />
                    </div>
                  </div>
                ) : project.image ? (
                  <div className="project-image">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} workflow`}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-contain"
                    />

                  </div>
                ) : (
                  <div
                    className="project-placeholder"
                    aria-hidden="true"
                  >
                    <div className="project-cover-logo">
                      <ToolLogo tool={project.tags[0]} size={42} />
                      <Workflow className="project-cover-fallback" size={34} strokeWidth={1.25} />
                    </div>
                    <span>{project.tags[0]}</span>
                    <ArrowDownRight size={24} />
                  </div>
                )}

                <div className="project-content">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(isExpanded ? null : index)
                    }
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                    className="project-toggle"
                  >
                    <h3>{project.title}</h3>

                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={isExpanded ? 'rotate-180' : ''}
                    />
                  </button>

                  <p>{project.description}</p>

                  {project.fullImage && (
                    <a
                      href={project.fullImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm text-accent hover:underline"
                      aria-label={`View full image for ${project.title} (opens in a new tab)`}
                    >
                      {project.companionImage ? 'View full form' : 'View full image'}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}

                  {project.companionImage && (
                    <a
                      href={project.companionImage.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 ml-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
                      aria-label="View full thank-you page (opens in a new tab)"
                    >
                      View thank-you page
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}

                  <div
                    id={detailsId}
                    hidden={!isExpanded}
                    className="project-details"
                  >
                    <p>{project.details}</p>
                  </div>

                  <div
                    className="project-tags"
                    aria-label={`${project.title} technologies and capabilities`}
                  >
                    {project.tags.map((tag) => (
                      <span className="project-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <details className="technology-card group mt-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
            How I built an AI-assisted contact sourcing system
            <ChevronDown size={18} aria-hidden="true" className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="pt-4">
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            I designed and operated a contact sourcing system for marketing and
            sales teams. I defined the business rules, configured integrations,
            coordinated AI agents, and reviewed AI-generated code and outputs
            against those rules.
          </p>
          <dl className="grid gap-4 text-sm leading-relaxed sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Research and verification</dt>
              <dd className="text-muted-foreground">Check existing HubSpot identities before using paid discovery. Research employers and brand ownership through official sources, qualify prospects by role, find work emails with Apollo.io and Hunter.io, and verify them independently with NeverBounce.</dd>
            </div>
            <div>
              <dt className="font-semibold">Audience preparation</dt>
              <dd className="text-muted-foreground">Enforce duplicate, suppression, historical outreach, and verification checks. Generate review workbooks and CSVs for HubSpot imports and prepare LinkedIn audiences for Dripify.</dd>
            </div>
            <div>
              <dt className="font-semibold">Data and operating costs</dt>
              <dd className="text-muted-foreground">Maintain a persistent contact database with versioned backups and recovery procedures. Track provider credits, reuse verified records, and monitor research coverage and quality.</dd>
            </div>
            <div>
              <dt className="font-semibold">Implementation and maintenance</dt>
              <dd className="text-muted-foreground">Coordinate GitHub and Render deployments, Google Drive workbooks, version-controlled architecture and SOPs, integration troubleshooting, and regression checks. Use Claude, Claude Code, OpenAI Codex, and ChatGPT for assisted implementation and review.</dd>
            </div>
          </dl>
          </div>
        </details>
      </div>
    </section>
  )
}
