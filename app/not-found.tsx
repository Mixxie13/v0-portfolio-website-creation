import Link from "next/link"

export default function NotFound() {
  return (
    <main className="service-page">
      <section className="service-page-hero" aria-labelledby="page-not-found">
        <div className="site-container">
          <div className="service-section-heading">
            <p className="eyebrow">404</p>
            <h1 id="page-not-found" className="text-4xl font-bold">Page not found</h1>
            <p>This page is no longer available at this address.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="button">Portfolio home</Link>
            <Link href="/#projects" className="button button-outline">Browse project library</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
