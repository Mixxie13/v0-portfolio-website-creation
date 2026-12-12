import { BarChart3, Database, GitBranch, Mail, Sparkles, Workflow } from "lucide-react"
import { ToolLogo } from "@/components/tool-logo"

const expertise = [
  {
    title: "CRM & Marketing Operations",
    icon: Database,
    details: [
      "HubSpot Marketing Hub, Sales Hub, and Content Hub Professional",
      "Contact, company, and deal management, lifecycle stages, pipelines, and brand-level associations",
      "Custom properties, record ID imports, enrichment, deduplication, identity reconciliation, and data quality checks",
      "Marketing contacts, static and active segments, subscription preferences, unsubscribes, and suppression",
    ],
  },
  {
    title: "Marketing Automation",
    icon: Workflow,
    details: [
      "HubSpot workflow enrollment and re-enrollment, deal automation, conditional branches, and delays",
      "Payment and form-triggered onboarding, marketing emails, internal notifications, and task assignment",
      "Campaign participation tracking, response handling, duplicate prevention, human review, testing, and alternatives for subscription limits",
    ],
  },
  {
    title: "Email Marketing & Lead Generation",
    icon: Mail,
    details: [
      "B2B campaign planning, audience segmentation, and coordination with LinkedIn prospecting",
      "Personalized sequences, follow-ups, templates, tokens, business-day schedules, and meeting booking",
      "Email verification, deliverability, bounce recovery, out-of-office handling, reply classification, and enrollment suppression",
    ],
  },
  {
    title: "Technical Integrations",
    icon: GitBranch,
    details: [
      "APIs, webhooks, workflow debugging, and cloud deployment coordination",
      "Netlify hosting, GitHub version control, and Render deployment workflows",
    ],
  },
  {
    title: "AI & Process Development",
    icon: Sparkles,
    details: [
      "AI-assisted development, agent setup with Hermes, prompt design, and version-controlled SOPs",
      "Implementation oversight, quality gates, and regression testing",
    ],
  },
  {
    title: "Analytics & Reporting",
    icon: BarChart3,
    details: [
      "HubSpot dashboards for enrollment, delivery, engagement, replies, and meetings",
      "Lead sourcing, verification, data quality, campaign coverage, and credit utilization reporting",
      "Management reporting and stakeholder updates",
    ],
  },
]

const technologies = [
  {
    title: "CRM & Operations",
    tools: ["Zoho CRM", "HubSpot", "Pipedrive", "GoHighLevel", "Zoho Inventory", "Zoho Desk", "Zoho Projects"],
  },
  {
    title: "Automation & Integration",
    tools: ["Zapier", "Make.com", "n8n", "Zoho Flow", "APIs", "Webhooks", "Deluge (Zoho Scripting)"],
  },
  {
    title: "E-Commerce & Platforms",
    tools: ["WordPress", "WooCommerce", "Stripe", "Simpro", "Freshdesk"],
  },
  {
    title: "Productivity & Collaboration",
    tools: ["Google Workspace", "Microsoft 365", "LinkedIn Sales Navigator", "WhatsApp"],
  },
]

export function TrustedTechnologies() {
  return (
    <section id="technologies" className="section-space trusted-technologies" aria-labelledby="technologies-heading">
      <div className="site-container">
        <div className="technologies-heading">
          <h2 id="technologies-heading">Skills &amp; Technologies</h2>
        </div>
        <h3 className="technology-group-heading">Platforms</h3>
        <div className="technology-card-grid">
          {technologies.map(({ title, tools }) => (
            <article className="technology-card platform-card" key={title}>
              <h4>{title}</h4>
              <ul>
                {tools.map((tool) => (
                  <li key={tool}>
                    <span className="platform-logo-slot" aria-hidden="true">
                      <ToolLogo tool={tool} size={20} />
                    </span>
                    {tool}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <h3 className="technology-group-heading mt-12">Expertise</h3>
        <div className="service-capability-grid">
          {expertise.map(({ title, icon: Icon, details }) => (
            <article className="technology-card" key={title}>
              <span className="service-detail-icon mb-4">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h4>{title}</h4>
              <ul>
                {details.map((detail) => (
                  <li key={detail}>
                    <span aria-hidden="true" className="technology-bullet" />
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
