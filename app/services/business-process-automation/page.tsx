                  <p>{area.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="service-page-section service-page-section-alt">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">02 / AUTOMATION PLATFORMS</p>

              <h2>
                Different tools.
                <br />
                <span className="service-heading-muted">
                  One process-first approach.
                </span>
              </h2>
            </div>

            <p>
              The platform should support the workflow rather than define it. I
              work across several automation tools and choose the approach
              around the applications, logic, data, and operational
              requirements involved.
            </p>
          </div>

          <div className="service-platform-grid">
            {platforms.map((platform, index) => (
              <article className="service-detail-card" key={platform.name}>
                <div className="service-detail-card-top">
                  <span className="service-detail-icon">
                    <Zap size={21} aria-hidden="true" />
                  </span>

                  <span className="service-detail-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{platform.name}</h3>
                <p>{platform.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="service-page-section">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">03 / WHAT I CAN HELP WITH</p>

              <h2>
                From repetitive work
                <br />
                <span className="service-heading-muted">
                  to connected workflows.
                </span>
              </h2>
            </div>

            <p>
              The exact automation depends on your current process and
              technology stack, but projects can include the following areas.
            </p>
          </div>

          <div className="service-deliverables-panel">
            <div className="service-deliverables-grid">
              {capabilities.map((capability) => (
                <div className="service-deliverable" key={capability}>
                  <span className="service-check">
                    <Check size={14} aria-hidden="true" />
                  </span>

                  <span>{capability}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="service-page-section service-page-section-alt">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">04 / RELATED CASE STUDIES</p>

              <h2>
                Automation applied
                <br />
                <span className="service-heading-muted">
                  to real operations.
                </span>
              </h2>
            </div>

            <p>
              Explore anonymous examples of workflow automation, CRM processes,
              connected systems, and data synchronization in business operations.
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

          <div className="service-section-action">
            <Link href="/#projects" className="button button-outline">
              Explore automation projects
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="service-page-section">
        <div className="site-container">
          <div className="service-section-heading">
            <div>
              <p className="eyebrow">05 / RELATED SERVICES</p>

              <h2>
                Connect automation
                <br />
                <span className="service-heading-muted">
                  with your systems and CRM.
                </span>
              </h2>
            </div>
