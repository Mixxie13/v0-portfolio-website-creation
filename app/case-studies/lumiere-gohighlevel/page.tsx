import type { Metadata } from "next"
import Image from "next/image"
import { CaseStudyDetail } from "@/components/case-study-detail"
import { LumiereRoutingDemo } from "@/components/lumiere-routing-demo"
import { lumiereGoHighLevel as card } from "@/lib/operations-case-studies"

export const metadata: Metadata = {
  title: card.title,
  description: card.summary,
  alternates: { canonical: card.href },
  openGraph: { title: card.title, description: card.summary, url: card.href, type: "article" },
}

const evidence = [
  {
    src: "/projects/lumiere-pipeline.png",
    alt: "Lumière client acquisition pipeline with fictional demo opportunities",
    title: "Sales pipeline and example records",
    caption: "A snapshot of the opportunity board during setup. All records and amounts are fictional demo data.",
    width: 2048,
    height: 1254,
  },
  {
    src: "/projects/lumiere-form.png",
    alt: "Lumière consultation form with a branded introduction and unfilled HighLevel fields",
    title: "Consultation form",
    caption: "The branded form uses native CRM fields for service interest, lead source, and communication preferences.",
    width: 802,
    height: 1452,
  },
  {
    src: "/projects/lumiere-thank-you.png",
    alt: "Lumière thank-you page with a checkmark and a message confirming receipt",
    title: "Thank-you page",
    caption: "The customer sees a confirmation that the request was received after submitting the form.",
    width: 1034,
    height: 1224,
  },
  {
    src: "/projects/lumiere-workflow.png",
    alt: "GoHighLevel draft workflow showing the Lumière form submission trigger and open-opportunity lookup",
    title: "Inside GoHighLevel",
    caption: "The native form trigger and the open-opportunity lookup that separates new and repeat inquiries.",
    width: 2048,
    height: 1009,
  },
  {
    src: "/projects/lumiere-email.png",
    alt: "The branded Lumière consultation acknowledgment rendered in Gmail with a personalized greeting",
    title: "What the recipient sees",
    caption: "The HTML design and first-name greeting rendered in a controlled Gmail test.",
    width: 2048,
    height: 1012,
  },
] as const

export default function LumiereGoHighLevelPage() {
  return (
    <CaseStudyDetail study={{
      title: card.title,
      status: card.label,
      summary: "A controlled test confirmed that the branded acknowledgment rendered in Gmail with the correct first-name greeting. This was a fictional demo, not a live client workflow.",
      tools: card.tags,
      challenge: "A new consultation inquiry needs prompt follow-up. A repeat inquiry needs the same care without creating a second active record. I used a fictional skincare studio to demonstrate both paths in one GoHighLevel account.",
      role: "I configured the CRM, designed the consultation form and its thank-you screen, built the intake workflow, and created a branded HTML acknowledgment. I kept the workflow in Draft and used only demo data.",
      flowTitle: "From consultation request to follow-up",
      flow: [
        ["Organize contacts and opportunities", "Set up an eight-stage pipeline, custom fields, tags, and saved views. The sample dataset included 20 demo contacts and 20 simulated opportunities."],
        ["Capture the consultation request", "Use a native HighLevel form styled with custom CSS. Capture service interest and lead source, then show a branded thank-you message after submission."],
        ["Check for an open opportunity", "Look up an open opportunity for the contact in the client acquisition pipeline before creating a new one. Route repeat inquiries to a separate internal notification."],
        ["Route new inquiries by service", "Set the opportunity value based on the service: Hydrating Facial ($120), Signature Facial ($150), Anti-Aging Facial ($180), or Other / unspecified ($0)."],
        ["Give the team a next action", "Use internal notifications and a shared follow-up task so the team can review the inquiry and arrange the consultation."],
        ["Acknowledge receipt", "Use a personalized HTML email to confirm receipt of the request without implying the appointment is already booked."],
      ],
      highlights: [
        ["CRM segmentation", "Ten contact Smart Lists and seven opportunity Smart Lists supported demo filtering and pipeline review. All records and amounts were simulated."],
        ["Native form with custom styling", "Native fields and submission handling stayed in HighLevel. A controlled form submission was recorded and the branded thank-you screen was checked."],
        ["Draft workflow safeguards", "I checked all four service branches, duplicate settings, and the assigned follow-up task. HighLevel reported zero validation errors; I did not run the full workflow or publish it.", ["workflow and operations consulting", "/services/workflow-operations-consulting"]],
      ],
      outcome: "One separate Gmail test confirmed the branded layout and personalized greeting. The message landed in Spam, so inbox placement remains unresolved. The workflow stayed unpublished and was not run end to end.",
      relatedServices: [
        ["Project library", "/#projects"],
        ["CRM implementation", "/services/crm-implementation"],
        ["Business process automation", "/services/business-process-automation"],
      ],
    }}>
      <section className="service-page-section" aria-labelledby="lumiere-evidence">
        <div className="site-container">
          <div className="service-section-heading">
            <h2 id="lumiere-evidence">Demo walkthrough and evidence</h2>
            <p>Compare both branches, then see the actual pipeline, form, thank-you page, workflow, and email from the demo.</p>
          </div>
          <LumiereRoutingDemo />
          <div className="grid gap-5 lg:grid-cols-2">
            {evidence.map(({ src, alt, title, caption, width, height }) => (
              <figure key={src} className="overflow-hidden rounded-xl border border-border bg-card">
                <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`View full image: ${title} (opens in a new tab)`} className="block bg-muted focus-visible:outline-2 focus-visible:outline-accent">
                  <Image src={src} alt={alt} width={width} height={height} className="aspect-video w-full object-cover object-top" />
                </a>
                <figcaption className="p-5">
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </CaseStudyDetail>
  )
}
