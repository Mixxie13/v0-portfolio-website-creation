import type { MetadataRoute } from "next"
import { marketingCaseStudies } from "@/lib/marketing-case-studies"
import { lumiereGoHighLevel } from "@/lib/operations-case-studies"

const siteUrl = "https://work-with-vega.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },

    ...marketingCaseStudies.map(({ slug }) => ({
      url: `${siteUrl}/case-studies/${slug}`,
    })),

    { url: `${siteUrl}${lumiereGoHighLevel.href}` },

    // Service pages
    {
      url: `${siteUrl}/services/crm-implementation`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/business-process-automation`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/systems-integration`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/workflow-operations-consulting`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/reporting-analytics`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/systems-architecture`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ]
}
