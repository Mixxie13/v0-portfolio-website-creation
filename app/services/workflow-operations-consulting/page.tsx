import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ClipboardList,
  Database,
  GitBranch,
  Network,
  Route,
  Search,
  Settings2,
  Workflow,
} from "lucide-react"

const siteUrl = "https://work-with-vega.vercel.app"
const pageUrl = `${siteUrl}/services/workflow-operations-consulting`

export const metadata: Metadata = {
  title: "Business Process & Workflow Consultant",

  description:
    "Business process mapping and workflow consulting for CRM, customer onboarding, lead routing, approvals, task ownership, and automation planning.",

  alternates: {
    canonical: "/services/workflow-operations-consulting",
  },

  openGraph: {
    type: "website",
    url: pageUrl,
    title: "Business Process & Workflow Consultant | Vega Morada",
    description:
      "Map workflows, identify bottlenecks, improve business processes, and design practical operational systems with Vega Morada.",
    siteName: "Vega Morada",
  },

  twitter: {
    card: "summary_large_image",
    title: "Business Process & Workflow Consultant | Vega Morada",
    description:
      "Workflow mapping, process improvement, operational systems, and practical workflow design for growing businesses.",
  },

  robots: {
    index: true,
    follow: true,
  },
}

const consultingAreas = [
  {
    icon: GitBranch,
    title: "Process mapping",
    description:
      "Document how work currently moves through your business, including people, applications, decisions, handoffs, information, and dependencies.",
  },
  {
    icon: Search,
    title: "Bottleneck identification",
    description:
      "Find delays, duplicated work, unclear ownership, unnecessary manual steps, and process gaps that make operations harder to manage.",
  },
  {
    icon: Workflow,
    title: "Workflow design",
    description:
      "Design clearer workflows with defined stages, responsibilities, triggers, decisions, handoffs, and expected outcomes.",
  },
  {
    icon: Network,
    title: "Systems alignment",
    description:
      "Clarify how your CRM, automation tools, communication platforms, databases, and other applications should support the workflow.",
  },
  {
    icon: Route,
    title: "Operational improvement",
    description:
      "Simplify processes and improve how information, tasks, approvals, customer activity, and internal work move through the business.",
  },
  {
    icon: Settings2,
    title: "Automation planning",
    description:
      "Identify which parts of a process are suitable for automation and which decisions or activities should remain human-led.",
  },
]

const process = [
  {
    number: "01",
    title: "Understand the current workflow",
    description:
      "Start with how the process actually works today, including the people involved, systems used, information required, decisions made, and desired outcome.",
  },
  {
    number: "02",
    title: "Map the process",
    description:
      "Break the workflow into stages, actions, handoffs, dependencies, decisions, and system interactions so the full process is visible.",
  },
  {
    number: "03",
    title: "Identify friction",
    description:
      "Review the workflow for unnecessary steps, duplicated work, delays, unclear ownership, disconnected systems, and opportunities for improvement.",
  },
  {
    number: "04",
    title: "Design the improved workflow",
    description:
      "Create a clearer process around the actual operational requirements rather than forcing the business into unnecessary complexity.",
  },
  {
    number: "05",
    title: "Align systems and automation",
    description:
      "Determine where CRM workflows, integrations, automation, notifications, reporting, or other systems can support the redesigned process.",
  },
  {
    number: "06",
    title: "Document the operating model",
    description:
      "Create a structure that makes the improved workflow easier to understand, implement, maintain, and hand over to the people who use it.",
  },
]

const helpWith = [
  "Business process and workflow mapping",
  "CRM process design",
  "Lead and customer lifecycle workflows",
  "Sales pipeline process improvement",
  "Operational bottleneck analysis",
  "Task and responsibility mapping",
  "Manual handoff reduction",
  "Approval and decision workflows",
  "Cross-team workflow design",
  "Systems and application mapping",
  "Automation opportunity assessment",
  "Workflow documentation and handover",
]

const caseStudies = [
  {
    title: "CRM & Customer Operations",
    description:
      "Operational systems work covering customer onboarding, CRM administration, process documentation, account coordination, and day-to-day business operations.",
    href: "/case-studies/crm-customer-operations",
  },
  {
    title: "E-commerce & Inventory Integration",
    description:
      "Operational coordination across product data, inventory management, order workflows, e-commerce systems, and process documentation.",
    href: "/case-studies/ecommerce-inventory-integration",
  },
]

const relatedServices = [
  {
    title: "CRM implementation & optimization",
    description:
      "Structure CRM pipelines, customer data, workflows, reporting, integrations, and automation around the business process.",
    href: "/services/crm-implementation",
    icon: Database,
  },
  {
    title: "Business process automation",
    description:
      "Turn suitable repetitive processes and manual handoffs into connected automated workflows.",
    href: "/services/business-process-automation",
    icon: Workflow,
  },
  {
    title: "Systems integration & APIs",
    description:
      "Connect applications, CRM platforms, APIs, webhooks, and data flows so the systems supporting the process can work together.",
    href: "/services/systems-integration",
    icon: Network,
  },
]

const faqs = [
  {
    question: "What does a business process consultant deliver?",
    answer:
      "A typical engagement produces a current-state workflow map, bottleneck and exception review, a proposed future-state workflow, an ownership matrix, a prioritized automation plan, and operating instructions. Implementation can be scoped separately so the plan does not depend on buying new tools.",
  },
  {
    question: "Which CRM workflow steps should remain manual?",
    answer:
      "Keep decisions requiring judgment or authorization human-led, such as ambiguous account matching, unusual billing exceptions, or approval of an asset version. Automate routine actions only when the input, owner, next step, and failure path are clear. My fictional GoHighLevel intake demo illustrates how new and repeat inquiries can follow different paths in a draft workflow.",
  },
  {
    question: "What is workflow and operations consulting?",
    answer:
      "Workflow and operations consulting focuses on understanding how work moves through a business and improving the processes, responsibilities, systems, and information flows involved. The goal is to create clearer and more practical ways of working.",
  },
  {
    question: "What is business process mapping?",
    answer:
      "Business process mapping documents the steps, decisions, people, systems, information, and handoffs involved in completing a business process. It makes the current workflow easier to understand and helps reveal gaps, delays, duplication, and improvement opportunities.",
  },
  {
    question: "Can workflow consulting help before implementing automation?",
    answer:
      "Yes. Understanding the process before automating it can help determine what should be automated, what should be simplified first, and where human decisions are still required. This can prevent unnecessary complexity from being built into an automated workflow.",
  },
  {
    question: "Can existing business processes be improved?",
    answer:
      "Yes. Existing workflows can be reviewed for unnecessary steps, duplicated work, unclear responsibilities, disconnected systems, manual handoffs, and other sources of friction. The process can then be redesigned around the actual operational requirements.",
  },
  {
    question: "Does workflow consulting include CRM processes?",
    answer:
      "Yes. CRM processes can include lead capture, qualification, assignment, pipeline stages, follow-ups, customer lifecycle management, task creation, reporting, notifications, and integrations with other business applications.",
  },
  {
    question: "How does an operations consulting project usually start?",
    answer:
      "A project usually starts by understanding the current process, the people involved, the applications being used, the information moving between them, the existing problems, and the desired outcome. The workflow can then be mapped and reviewed before improvements are designed.",
  },
]

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${pageUrl}/#service`,
  name: "Workflow & Operations Consulting",
  url: pageUrl,
  description:
    "Workflow and operations consulting focused on business process mapping, workflow design, bottleneck identification, systems alignment, and operational improvement.",
  provider: {
    "@type": "Person",
    "@id": `${siteUrl}/#vega-morada`,
    name: "Vega Morada",
    url: siteUrl,
  },
  serviceType: [
    "Workflow Consulting",
    "Operations Consulting",
    "Business Process Mapping",
    "Workflow Design",
    "Process Improvement",
  ],
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: `${siteUrl}/#services`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Workflow & Operations Consulting",
      item: pageUrl,
    },
  ],
}

export default function WorkflowOperationsConsultingPage() {
  return (
    <main className="service-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            serviceSchema,
            breadcrumbSchema,
          ]).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="service-page-hero">
        <div className="site-container">
          <Link href="/#services" className="service-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to services
          </Link>

          <div className="service-hero-grid">
            <div className="service-hero-title">
              <p className="eyebrow">
                WORKFLOW CONSULTING · OPERATIONS · PROCESS DESIGN
              </p>

              <h1>
                Workflow &amp; operations
                <br />
                <span className="gradient-text">consulting.</span>
              </h1>
            </div>

            <div className="service-hero-copy">
              <p>When leads stall, customers repeat details, or an approval lacks an owner, a new tool won&apos;t fix the handoff. I help sales and operations teams map CRM workflows, customer onboarding, and internal approvals, then decide what to automate and what needs a person.</p>
              <p className="mt-3 text-sm">
                <Link href="/case-studies/lumiere-gohighlevel" className="font-medium text-accent underline underline-offset-4">Walk through the new and repeat inquiry paths in my GoHighLevel demo.</Link>
              </p>

              <div
                className="service-platform-tags"
                aria-label="Workflow and operations capabilities"
              >
                <span>Process Mapping</span>
                <span>Operations</span>
                <span>Workflow Design</span>
                <span>Process Improvement</span>
              </div>

              <div className="service-hero-cta">
                <Link href="/#contact" className="button">
                  Discuss your workflow
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="service-page-section">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">01 / THE APPROACH</p>

              <h2>
                Improve the process,
                <br />
                <span className="service-heading-muted">
                  not just the individual task.
                </span>
              </h2>
            </div>

            <p>
              Useful operational improvement starts by understanding the whole
              workflow. That means looking at the people, systems, information,
              decisions, dependencies, and handoffs involved before deciding
              what should change.
            </p>
          </div>

          <div className="service-capability-grid">
            {consultingAreas.map((area, index) => {
              const Icon = area.icon

              return (
                <article className="service-detail-card" key={area.title}>
                  <div className="service-detail-card-top">
                    <span className="service-detail-icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>

                    <span className="service-detail-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CONSULTING PROCESS */}
      <section className="service-page-section service-page-section-alt">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">02 / CONSULTING PROCESS</p>

              <h2>
                Understand first.
                <br />
                <span className="service-heading-muted">
                  Improve second.
                </span>
              </h2>
            </div>

            <p>
              The exact approach depends on the business and workflow, but the
              process is designed to move from understanding the current state
              toward a clearer and more maintainable operating model.
            </p>
          </div>

          <div className="service-capability-grid">
            {process.map((step) => (
              <article className="service-detail-card" key={step.number}>
                <div className="service-detail-card-top">
                  <span className="service-detail-icon">
                    <ClipboardList size={21} aria-hidden="true" />
                  </span>

                  <span className="service-detail-number">{step.number}</span>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT I CAN HELP WITH */}
      <section className="service-page-section">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">03 / WHAT I CAN HELP WITH</p>

              <h2>
                From process friction
                <br />
                <span className="service-heading-muted">
                  to clearer operations.
                </span>
              </h2>
            </div>

            <p>
              Every workflow is different, but consulting projects can cover
              the following operational and process areas.
            </p>
          </div>

          <div className="service-capability-grid mb-8" aria-label="Example project deliverables">
            <article className="service-detail-card">
              <h3>Current-state workflow map</h3>
              <p>Capture the actual steps, systems, owners, delays, and handoffs before changing them.</p>
            </article>
            <article className="service-detail-card">
              <h3>Future-state process and ownership</h3>
              <p>Define who does the next action, what evidence or approval is required, and what triggers reminders or exception review.</p>
            </article>
            <article className="service-detail-card">
              <h3>Automation and handover plan</h3>
              <p>Prioritize repeatable CRM tasks, document manual decisions, and agree on positive and negative test scenarios before launch.</p>
            </article>
          </div>

          <div className="service-deliverables-panel">
            <div className="service-deliverables-grid">
              {helpWith.map((item) => (
                <div className="service-deliverable" key={item}>
                  <span className="service-check">
                    <Check size={14} aria-hidden="true" />
                  </span>

                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RELATED CASE STUDIES */}
      <section className="service-page-section service-page-section-alt">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">04 / RELATED CASE STUDIES</p>

              <h2>
                Operational workflows
                <br />
                <span className="service-heading-muted">
                  applied to real businesses.
                </span>
              </h2>
            </div>

            <p>
              Explore examples involving operational coordination, customer
              workflows, CRM administration, process documentation, connected
              systems, and day-to-day business operations.
            </p>
          </div>

          <div className="service-case-grid">
            {caseStudies.map((study) => (
              <Link
                href={study.href}
                className="service-case-card"
                key={study.title}
              >
                <div>
                  <span className="service-card-label">ANONYMOUS CASE STUDY</span>

                  <h3>{study.title}</h3>

                  <p>{study.description}</p>
                </div>

                <div className="service-card-link">
                  <span>View case study</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONNECTED SERVICES */}
      <section className="service-page-section">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">05 / CONNECTED SERVICES</p>

              <h2>
                Processes and technology
                <br />
                <span className="service-heading-muted">
                  should work together.
                </span>
              </h2>
            </div>

            <p>
              Workflow consulting can lead into CRM optimization, automation,
              or systems integration when technology changes are needed to
              support the improved process.
            </p>
          </div>

          <div className="related-service-grid">
            {relatedServices.map((service) => {
              const Icon = service.icon

              return (
                <Link
                  href={service.href}
                  className="related-service-card"
                  key={service.title}
                >
                  <span className="service-detail-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>

                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>

                  <ArrowUpRight
                    className="related-service-arrow"
                    size={18}
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="service-page-section service-page-section-alt">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">06 / WORKFLOW QUESTIONS</p>

              <h2>
                Workflow &amp; operations
                <br />
                <span className="service-heading-muted">
                  questions answered.
                </span>
              </h2>
            </div>

            <p>
              Straightforward answers about process mapping, workflow design,
              operations improvement, CRM processes, and automation planning.
            </p>
          </div>

          <div className="service-faq-grid">
            {faqs.map((faq) => (
              <article className="service-faq-card" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="service-page-cta-section">
        <div className="site-container">
          <div className="service-cta-panel">
            <div>
              <p className="eyebrow">WORKFLOW CONSULTING</p>

              <h2>
                Ready to build
                <br />
                <span className="gradient-text">a clearer process?</span>
              </h2>
            </div>

            <div className="service-cta-copy">
              <p>
                Tell me how the process works today, where the friction happens,
                which people and systems are involved, and what you want the
                workflow to accomplish.
              </p>

              <Link href="/#contact" className="button">
                Discuss your workflow
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
