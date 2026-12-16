import { ArrowUpRight, Linkedin, Mail } from "lucide-react"

const email = "moradavega143@gmail.com"
const inquiry = "CRM or automation project inquiry"

export function Contact() {
  return (
    <section id="contact" className="section-space" aria-labelledby="contact-heading">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">06 / LET&apos;S WORK TOGETHER</p>
            <h2 id="contact-heading">
              What&apos;s slowing<br />
              <span className="gradient-text">your team down?</span>
            </h2>
          </div>
          <p>Tell me what you&apos;re trying to fix. You don&apos;t need a finished brief to start.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="service-card">
            <h3>Start a conversation</h3>
            <p>Email me directly, or reach out on LinkedIn or Upwork.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={`mailto:${email}?subject=${encodeURIComponent(inquiry)}`} className="button">
                <Mail size={17} aria-hidden="true" />
                Email Vega
              </a>
              <a href="https://linkedin.com/in/vegamorada" target="_blank" rel="noopener noreferrer" className="button button-outline">
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href="https://www.upwork.com/freelancers/~01513b65b8672f7efa" target="_blank" rel="noopener noreferrer" className="button button-outline">
                Upwork
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-4 break-all text-sm text-muted-foreground">{email}</p>
          </div>

          <div className="service-card">
            <h3>What to include</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>Which tools your team uses today.</li>
              <li>Where work gets stuck, repeated, or lost.</li>
              <li>What you want to work differently and any deadline you have.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
