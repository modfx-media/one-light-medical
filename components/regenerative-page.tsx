import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { RegenBars, RegenOrbit, RegenRings, RegenTimeline } from "@/components/regen-motion";
import { ServicesNav } from "@/components/services-nav";
import { regenerativeContent, type RegenerativeContent } from "@/lib/cms/content/regenerative";
import { BUSINESS, SITE_URL } from "@/lib/site";

export function RegenerativePage({ content = regenerativeContent }: { content?: RegenerativeContent }) {
  const PILLARS = content.pillars;
  const STEPS = content.steps;
  const JUMP = PILLARS.map((item) => ({ id: item.id, label: item.title }));
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/regenerative/#webpage`,
    url: `${SITE_URL}/regenerative/`,
    name: content.seoName,
    description: content.seoDescription,
  };


  return (
    <div className="rg">
      <JsonLd graphs={[pageSchema]} />

      <section className="rg-hero">
        <div className="wrap rg-hero-grid">
          <div>
            <p className="rg-kicker">
              {content.kicker} · {BUSINESS.addressLocality}, {BUSINESS.addressRegion}
            </p>
            <h1>{content.h1}</h1>
            <p className="rg-lead">{content.lead}</p>
            <p className="rg-actions">
              <Link href={content.primaryHref} className="btn btn-gradient">
                {content.primaryCta}
              </Link>
              <a href={content.secondaryHref} className="btn btn-ghost">
                {content.secondaryCta}
              </a>
            </p>
          </div>
          <div className="rg-hero-figure">
            <img
              src={content.heroImage}
              alt={content.heroAlt}
              width={808}
              height={515}
            />
            <RegenOrbit />
          </div>
        </div>
      </section>

      <section className="rg-graphs" id="pillars">
        <div className="wrap">
          <p className="rg-kicker">{content.graphsKicker}</p>
          <h2>{content.graphsTitle}</h2>
          <p className="rg-graphs-lead">{content.graphsLead}</p>
          <RegenRings />
        </div>
      </section>

      <ServicesNav items={JUMP} className="rg-rail" label={content.navLabel} />

      {PILLARS.map((item, index) => (
        <section
          className={`rg-block${index % 2 ? " is-flip is-alt" : ""}${index === 2 ? " is-dark" : ""}`}
          id={item.id}
          key={item.id}
        >
          <div className="wrap rg-block-grid">
            <figure>
              <img src={item.src} alt={item.alt} width={640} height={800} />
            </figure>
            <div>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <p className="rg-kicker rg-kicker-brand">{item.kicker}</p>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
              <RegenBars items={item.graph} />
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {item.note ? <p className="rg-note">{item.note}</p> : null}
              <Link href={item.href}>{content.learnMore}</Link>
            </div>
          </div>
        </section>
      ))}

      <section className="rg-steps">
        <div className="wrap">
          <p className="rg-kicker rg-kicker-brand">{content.stepsKicker}</p>
          <h2>{content.stepsTitle}</h2>
          <RegenTimeline steps={STEPS} />
        </div>
      </section>

      <section className="rg-cta">
        <div className="wrap rg-cta-grid">
          <div>
            <h2>{content.ctaTitle}</h2>
            <p>{content.ctaBody}</p>
            <Link href={content.ctaHref} className="btn btn-gradient">
              {content.ctaLabel}
            </Link>
          </div>
          <div className="rg-cta-contact">
            <p className="rg-kicker">{content.callKicker}</p>
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
            <p>
              {BUSINESS.streetAddress}
              <br />
              {BUSINESS.addressLocality}, {BUSINESS.addressRegion} {BUSINESS.postalCode}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
