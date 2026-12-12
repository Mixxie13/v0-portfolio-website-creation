import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudyDetail } from "@/components/case-study-detail"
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

  return <CaseStudyDetail study={study} />
}
