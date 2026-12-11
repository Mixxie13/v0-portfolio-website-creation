
"use client"

import Link from "next/link"
import { marketingCaseStudies } from "@/lib/marketing-case-studies"
import { useState } from "react"
import { ArrowUpRight } from "lucide-react"

const caseStudies = [
  {
    title: "CRM & Customer Operations",
    role: "Operations Management & CRM Administration",
    positioning:
      "Customer onboarding, CRM administration, operational workflows, process documentation, and business systems coordination.",
    challenge:
      "A service-based organization needed more structured processes for customer onboarding, account administration, internal coordination, and recurring operational activities.",
    solution:
      "Supported CRM administration, structured customer onboarding workflows, coordinated account and operational processes, developed standard operating procedures, and supported planning for business systems improvements.",
    systemsUsed: [
      "CRM Systems",
      "Project Management",
      "Billing Workflows",
      "Business Documentation",
      "Collaboration Tools",
    ],
    operationalCoordination:
      "Coordinated customer onboarding, maintained operational follow-ups, supported account administration, documented recurring procedures, and helped teams manage responsibilities across customer-facing processes.",
    outcome:
      "Supported clearer operational responsibilities, more consistent onboarding procedures, improved workflow coordination, and better documentation of recurring business activities.",
    responsibilities: [
      "Managed customer onboarding and operational support",
      "Supported CRM administration and customer record management",
      "Coordinated account setup and customer follow-ups",
      "Managed recurring operational tasks and workflows",
      "Supported customer communication and service coordination",
      "Coordinated internal teams and operational handoffs",
      "Developed SOPs and process documentation",
      "Supported billing-related administrative activities",
      "Assisted with business systems planning",
    ],
    href: "/case-studies/crm-customer-operations",
  },
  {
    title: "E-commerce & Inventory Integration",
    role: "Systems Integration & Operations Consulting",
    positioning:
      "Inventory workflows, product data coordination, e-commerce systems integration, process automation, and operational workflow design.",
    challenge:
      "An e-commerce operation needed more consistent product information between its sales and inventory systems, clearer order workflows, and more structured operational processes.",
    solution:
      "Designed inventory management workflows, developed product data synchronization strategies, mapped order and product processes, structured automation scenarios, and documented repeatable operational procedures.",
    systemsUsed: [
      "Inventory Management",
      "E-commerce Platforms",
      "CRM Systems",
      "Integration Tools",
      "Workflow Automation",
    ],
    operationalCoordination:
      "Coordinated product information workflows, mapped inventory and order processes, supported integration planning, organized operational data, and developed documentation for connected business systems.",
    outcome:
      "Supported more consistent product information, clearer inventory workflows, reduced reliance on repetitive manual processes, and better coordination between operational systems.",
    responsibilities: [
      "Designed inventory and product management workflows",
      "Developed product data synchronization strategies",
      "Mapped e-commerce and order management processes",
      "Structured workflow automation scenarios",
      "Supported integration planning between business systems",
      "Created process maps and operational documentation",
      "Organized product information management workflows",
      "Supported reporting and data organization",
      "Developed repeatable operational procedures",
    ],
    href: "/case-studies/ecommerce-inventory-integration",
  },
  {
    title: "CRM Architecture & Business Reporting",
    role: "CRM Systems Implementation & Reporting",
    positioning:
      "CRM architecture, customer lifecycle workflows, service management, KPI reporting, automation planning, and operational visibility.",
    challenge:
      "A service-based business needed a more structured CRM environment to manage customer activity, organize service workflows, improve reporting visibility, and support future automation.",
    solution:
      "Designed CRM architecture, mapped customer lifecycle processes, structured service management workflows, developed reporting frameworks, and planned automation strategies to support more organized operations.",
    systemsUsed: [
      "CRM Systems",
      "Customer Service Platforms",
      "Workflow Automation",
      "Reporting Tools",
      "Integration Platforms",
    ],
    operationalCoordination:
      "Mapped customer processes, structured service workflows, coordinated CRM implementation planning, developed reporting frameworks, and documented operational requirements for connected systems.",
    outcome:
      "Established a clearer CRM implementation framework, more structured customer workflows, improved reporting organization, and a stronger foundation for future automation.",
    responsibilities: [
      "Designed CRM architecture and customer workflows",
      "Mapped customer lifecycle processes",
      "Structured customer service and ticket workflows",
      "Developed business process maps",
      "Planned workflow automation strategies",
      "Designed KPI reporting structures",
      "Developed financial reporting frameworks",
      "Supported implementation planning",
      "Created operational process documentation",
    ],
    href: "/case-studies/crm-business-reporting",
  },
]

export function Experience() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      id="case-studies"
      className="section-space case-studies-section"
      aria-labelledby="case-studies-heading"
    >
      <div className="site-container">
        <div className="text-center mb-16">
          <p className="eyebrow">
            02 / REAL BUSINESS, REAL SYSTEMS
          </p>

          <h2
            id="case-studies-heading"
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            The work behind the workflows.
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Explore selected examples of my work in CRM
            implementation, systems architecture, business
            process automation, and operational transformation.
            Client identities have been omitted for privacy.
          </p>
        </div>

        <div className="service-platform-grid mb-12">
          {marketingCaseStudies.map((study) => (
            <Link key={study.slug} href={`/case-studies/${study.slug}`} className="service-case-card">
              <div>
                <span className="service-card-label">{study.status}</span>
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Case Study Navigation */}
          <div className="lg:col-span-1">
            <div className="space-y-3 lg:sticky lg:top-24">
              {caseStudies.map((study, index) => (
                <button
                  key={study.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={activeIndex === index}
                  aria-controls={`case-study-${index}`}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                    activeIndex === index
                      ? "glass-effect bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 hover-glow"
                      : "glass-effect border border-border/50 hover:border-primary/30"
                  }`}
                >
                  <div className="font-bold text-sm text-foreground">
                    {study.title}
                  </div>

                  <div
                    className={`text-xs mt-1 ${
                      activeIndex === index
                        ? "text-accent"
                        : "text-muted-foreground"
                    }`}
                  >
                    {study.role}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Case Study Details */}
          <div className="lg:col-span-2">
            {caseStudies.map((study, index) => (
              <div
                key={study.title}
                id={`case-study-${index}`}
                className={`transition-all duration-300 ${
                  activeIndex === index
                    ? "opacity-100 animate-fade-in-up"
                    : "hidden"
                }`}
              >
                <article className="glass-effect gradient-border rounded-lg p-8 space-y-8">
                  {/* Header */}
                  <div>
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      {study.title}
                    </h3>

                    <p className="text-primary font-semibold mb-3">
                      {study.role}
                    </p>

                    <p className="text-muted-foreground italic">
                      {study.positioning}
                    </p>
                  </div>

                  {/* Business Challenge */}
                  <div className="border-t border-border pt-6">
                    <h4 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                      <span
                        className="inline-block w-2 h-2 bg-primary rounded-full"
                        aria-hidden="true"
                      />
                      Business Challenge
                    </h4>

                    <p className="text-muted-foreground leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="border-t border-border pt-6">
                    <h4 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                      <span
                        className="inline-block w-2 h-2 bg-primary rounded-full"
                        aria-hidden="true"
                      />
                      Solution Designed
                    </h4>

                    <p className="text-muted-foreground leading-relaxed">
                      {study.solution}
                    </p>
                  </div>

                  {/* Systems Used */}
                  <div className="border-t border-border/30 pt-6">
                    <h4 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                      <span
                        className="inline-block w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full"
                        aria-hidden="true"
                      />
                      Systems &amp; Technologies
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {study.systemsUsed.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary/20 text-accent text-xs rounded-full font-medium border border-primary/30 hover:border-primary/60 transition"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Operational Coordination */}
                  <div className="border-t border-border pt-6">
                    <h4 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                      <span
                        className="inline-block w-2 h-2 bg-primary rounded-full"
                        aria-hidden="true"
                      />
                      Operational Coordination &amp; Process Management
                    </h4>

                    <p className="text-muted-foreground leading-relaxed">
                      {study.operationalCoordination}
                    </p>
                  </div>

                  {/* Outcomes */}
                  <div className="border-t border-border pt-6">
                    <h4 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                      <span
                        className="inline-block w-2 h-2 bg-primary rounded-full"
                        aria-hidden="true"
                      />
                      Business Outcomes
                    </h4>

                    <p className="text-muted-foreground leading-relaxed">
                      {study.outcome}
                    </p>
                  </div>

                  {/* Responsibilities */}
                  <div className="border-t border-border pt-6">
                    <h4 className="text-lg font-bold text-foreground mb-4">
                      Key Responsibilities
                    </h4>

                    <ul className="space-y-2">
                      {study.responsibilities.map(
                        (responsibility) => (
                          <li
                            key={responsibility}
                            className="text-muted-foreground text-sm flex gap-3"
                          >
                            <span className="text-primary font-bold mt-1">
                              →
                            </span>

                            <span>{responsibility}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Dedicated Case Study Link */}
                  <div className="border-t border-border pt-6">
                    <Link
                      href={study.href}
                      className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors"
                      aria-label={`View the full ${study.title} case study`}
                    >
                      View full case study
                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
