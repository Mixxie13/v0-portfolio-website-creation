import type { MetadataRoute } from "next"
import { marketingCaseStudies } from "@/lib/marketing-case-studies"
import { lumiereGoHighLevel } from "@/lib/operations-case-studies"

const siteUrl = "https://work-with-vega.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
    },

    ...marketingCaseStudies.map(({ slug }) => ({
      url: `${siteUrl}/case-studies/${slug}`,
    })),

    { url: `${siteUrl}${lumiereGoHighLevel.href}` },

    // Service pages
    {
      url: `${siteUrl}/services/crm-implementation`,
    },
    {
      url: `${siteUrl}/services/business-process-automation`,
    },
    {
      url: `${siteUrl}/services/systems-integration`,
    },
    {
      url: `${siteUrl}/services/workflow-operations-consulting`,
    },
    {
      url: `${siteUrl}/services/reporting-analytics`,
    },
    {
      url: `${siteUrl}/services/systems-architecture`,
    },
  ]
}
