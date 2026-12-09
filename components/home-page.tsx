import Link from "next/link";

import { GoogleReviewsSection } from "@/components/google-reviews-section";
import { JsonLd } from "@/components/json-ld";
import { OutcomeDials } from "@/components/outcome-dials";
import { RegenerativePillars } from "@/components/regenerative-pillars";
import { homeContent, type HomeContent } from "@/lib/cms/content/home";
import { getPageSchema } from "@/lib/schema";

export function HomePage({ content = homeContent }: { content?: HomeContent }) {
  const REASONS = content.reasons;
  const SERVICE_GROUPS = content.serviceGroups;
  const OUTCOMES = content.outcomes;
  const faqs = { items: content.faqs };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.items.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };


  return (
    <>
      <JsonLd graphs={[...getPageSchema("/"), faqSchema]} />
      <div className="home">
        <section className="hero">
          {/* TODO: final hero art is being reworked. This file is the client-supplied
              regenerative banner parked at a clearly named placeholder path. */}
          <img
            className="hero-art"
            src={content.heroImage}
            alt={content.heroAlt}
            width={1672}
            height={941}
          />
          <div className="hero-copy">
            <h1>
              <span className="hero-lead">{content.heroLead}</span>
              {content.heroLine}
              <br className="br-lg" />{` ${content.heroTail}`}
            </h1>
            <p>{content.heroBody}</p>
            <hr className="hero-rule" />
            <p className="hero-actions">
              <Link href={content.primaryHref} className="btn btn-gradient">
                {content.primaryCta}
              </Link>
              <Link href={content.secondaryHref} className="btn btn-ghost">
                {content.secondaryCta}
              </Link>
            </p>
          </div>
        </section>

        <RegenerativePillars pillars={content.pillars} eyebrow={content.pillarEyebrow} title={content.pillarTitle} cta={content.pillarCta} />

        <div className="light-band">
          <img
            className="light-band-art"
            src={content.backdrop}
            alt=""
            width={2907}
            height={1937}
          />

          <section className="commitment" id="services">
            <div className="wrap commitment-head">
              <h2>
                {content.commitment[0]}
                <br className="br-lg" />{` ${content.commitment[1]}`}
                <br className="br-lg" />{` ${content.commitment[2]}`}
                <br className="br-lg" />{` ${content.commitment[3]}`}
              </h2>
              <p>{content.commitmentBody}</p>
            </div>

            {/* Equal at rest, per the frame; hovering or tabbing hands the
                expansion to whichever card the visitor is on. */}
            {SERVICE_GROUPS.map((group) => (
              <div className="svc-group" key={group.heading ?? group.items[0].href}>
                {group.heading ? <h3 className="svc-group-label">{group.heading}</h3> : null}
                <ul className="svc-track">
                  {group.items.map((service) => (
                    <li className="svc-card" key={service.href} id={service.id}>
                      <img src={service.src} alt={service.alt} width={663} height={930} />
                      <Link href={service.href}>
                        <span className="svc-badge" aria-hidden="true" />
                        <span className="svc-body">
                          <span className="svc-title">{service.title}</span>
                          <span className="svc-copy">{service.copy}</span>
                          <span className="svc-more">{content.learnMore}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="why">
            <div className="wrap">
              <h2>{content.whyTitle}</h2>
              <div className="reason-grid">
                {REASONS.map((reason) => (
                  <article className="reason" key={reason.title}>
                    <img src={reason.src} alt={reason.alt} width={808} height={515} />
                    <div>
                      <h3>{reason.title}</h3>
                      <p>{reason.copy}</p>
                    </div>
                  </article>
                ))}
              </div>
              <p className="why-actions">
                <Link href={content.whyPrimaryHref} className="btn btn-gradient">
                  {content.whyPrimary}
                </Link>
                <Link href={content.whySecondaryHref} className="btn btn-aqua">
                  {content.whySecondary}
                </Link>
              </p>
            </div>
          </section>
        </div>

        <section className="iv-therapy">
          <img
            className="iv-art"
            src={content.ivImage}
            alt=""
            width={2880}
            height={1182}
          />
          <div className="iv-panel">
            <h2>
              {content.ivTitle[0]}
              <br className="br-lg" />{` ${content.ivTitle[1]}`}
            </h2>
            <p>{content.ivBody}</p>
            <p className="iv-actions">
              <Link href={content.ivPrimaryHref} className="btn btn-gradient">
                {content.ivPrimary}
              </Link>
              <Link href={content.ivSecondaryHref} className="btn btn-ghost">
                {content.ivSecondary}
              </Link>
            </p>
          </div>
        </section>

        <section className="restore">
          <img
            className="restore-art"
            src={content.restoreImage}
            alt=""
            width={1712}
            height={985}
          />
          <img className="restore-mark" src={content.restoreMark} alt="" aria-hidden="true" />
          <div className="restore-copy">
            <h2>
              {content.restoreTitle[0]}
              <br className="br-lg" />{` ${content.restoreTitle[1]}`}
            </h2>
            <p>{content.restoreBody}</p>
            <p className="restore-actions">
              <Link href={content.restorePrimaryHref} className="btn btn-gradient">
                {content.restorePrimary}
              </Link>
              <Link href={content.restoreSecondaryHref} className="btn btn-ghost">
                {content.restoreSecondary}
              </Link>
            </p>
          </div>
        </section>

        <section className="outcomes">
          {/* One shared stroke gradient for all four dials -- SVG can't inherit a
              CSS gradient onto a stroke, so it lives in a def the dials point at. */}
          <svg className="outcomes-defs" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="dial-stroke" x1="0.1" y1="0.92" x2="0.86" y2="0.08">
                <stop offset="0" stopColor="#0c1c46" />
                <stop offset="0.55" stopColor="#233b93" />
                <stop offset="1" stopColor="#3450b8" />
              </linearGradient>
            </defs>
          </svg>

          <div className="wrap outcomes-head">
            <h2>
              {content.outcomesTitle[0]}
              <br className="br-lg" />{` ${content.outcomesTitle[1]}`}
            </h2>
            <p>{content.outcomesBody}</p>
          </div>

          <OutcomeDials items={OUTCOMES} />
        </section>

        <GoogleReviewsSection
          titleLead={content.reviewsTitleLead}
          titleRest={content.reviewsTitleRest}
          intro={content.reviewsIntro}
          viewAll={content.reviewsViewAll}
          fallbackSummary={content.reviewsFallback}
        />

        <section className="faq">
          <div className="wrap">
            <h2>{content.faqTitle}</h2>
            {/* Native disclosure widgets: the answers stay in the document for
                crawlers and assistive tech whether or not a row is open. */}
            <ul className="faq-list">
              {faqs.items.map((faq, index) => (
                <li key={faq.q}>
                  <details className="faq-item" open={index === 0}>
                    <summary>
                      <span className="faq-q">{faq.q}</span>
                      <span className="faq-mark" aria-hidden="true" />
                    </summary>
                    <p>{faq.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="closer">
          <img
            className="closer-art"
            src={content.closerImage}
            alt=""
            width={2880}
            height={1000}
          />
          <div className="closer-panel">
            <h2>
              {content.closerTitle[0]}
              <br className="br-lg" />{` ${content.closerTitle[1]}`}
            </h2>
            <p>{content.closerBody}</p>
            <Link href={content.closerHref} className="btn closer-btn">
              {content.closerCta}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
