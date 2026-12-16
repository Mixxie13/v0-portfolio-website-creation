import type { Metadata } from "next"
import { CaseStudyDetail } from "@/components/case-study-detail"
import { inventoryIntegration as card } from "@/lib/operations-case-studies"

const siteUrl = "https://work-with-vega.vercel.app"
const pagePath = card.href
const pageUrl = `${siteUrl}${pagePath}`

export const metadata: Metadata = {
  title: "E-commerce & Inventory Integration | Case Study",
  description:
    "An anonymous case study about inventory workflows, e-commerce data synchronization, business systems integration, and process automation.",
  alternates: {
    canonical: pagePath,
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: "E-commerce & Inventory Integration | Vega Morada",
    description:
      "An anonymous project example covering inventory processes, product data coordination, systems integration, and operational workflows.",
    siteName: "Vega Morada",
  },
}

const outcomes = [
  "In controlled stock and price tests, Make.com applied the changes to the matching WooCommerce products and variations without a second manual edit.",
  "Verified the new-product flow with a WooCommerce draft so the catalog could be reviewed before publishing.",
  "Backfilled WooCommerce product IDs in Zoho for mapped items. Records without usable SKUs or matching information still needed cleanup.",
]

const caseStudySchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${pageUrl}#article`,
  headline:
    "E-commerce & Inventory Integration — Anonymous Case Study",
  description:
    "An anonymous project example covering inventory workflows, product data coordination, automation, and systems integration.",
  url: pageUrl,
  mainEntityOfPage: pageUrl,
  author: {
    "@type": "Person",
    "@id": `${siteUrl}/#vega-morada`,
    name: "Vega Morada",
    url: siteUrl,
  },
}

export default function OperationsCaseStudyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudySchema).replace(/</g, "\\u003c"),
        }}
      />
      <CaseStudyDetail study={{
        title: card.title,
        status: card.label,
        summary: "In a controlled test, a stock or price change in Zoho Inventory updated the matching WooCommerce variation automatically. No one had to enter the same change in the store.",
        tools: card.tags,
        challenge: "The storefront, inventory system, and operational tools each needed different views of the same products and orders. Re-entering information made it harder to keep product records consistent and determine which order details downstream teams needed, particularly when products had multiple variants.",
        role: "I designed workflows around WooCommerce and Zoho Inventory, including product synchronization, variant handling, and order handoffs. I structured automation scenarios in Make.com and Zoho Flow, mapped product information to jobs in Simpro, and wrote procedures for maintaining the connected processes.",
        flowTitle: "Integration approach",
        flow: [
          [
            "Trace product and order records",
            "Map how product records, variants, inventory information, and orders move through the storefront and operational systems. Identify where people had to re-enter information or reconcile records.",
          ],
          [
            "Design the inventory structure",
            "Organize product and variant records in Zoho Inventory around the information needed for inventory management. Define how those records relate to the products shown in WooCommerce.",
          ],
          [
            "Match records before syncing",
            "Use existing product and variant identifiers to match records across systems. Account for missing mappings so a follow-up update can reach the right item.",
          ],
          [
            "Plan synchronization and automation",
            "Use Zoho Inventory as the source of truth. Make.com sends product updates to WooCommerce using the mapped product and variation IDs.",
          ],
          [
            "Connect orders to downstream work",
            "Map what the inventory and operations teams need from an incoming order. Include product-to-job mapping in Simpro so the operational workflow has the relevant item information.",
          ],
          [
            "Document daily operations",
            "Write procedures for routine product updates, inventory work, and order handling. Document the relationships between the records so the team can investigate discrepancies and maintain consistent reporting.",
          ],
        ],
        highlights: [
          [
            "Product and variant synchronization",
            "Tested product creation and stock and price updates, including on variations. Record matching was critical to keeping updates attached to the intended WooCommerce product.",
          ],
          [
            "Order and job coordination",
            "I mapped which product and order information should move downstream and where teams needed to take over. Simpro product-to-job mapping helped define how item data would be used in operational work.",
          ],
          [
            "Automation and maintenance",
            "I organized Make.com and Zoho Flow scenarios around repeatable product and order activities. Process maps and written procedures recorded which system handled each part of the workflow and how the team would review discrepancies.",
          ],
        ],
        outcome: outcomes,
        relatedServices: [
          ["Systems integration", "/services/systems-integration"],
          ["Process automation", "/services/business-process-automation"],
        ],
      }} />
    </>
  )
}
