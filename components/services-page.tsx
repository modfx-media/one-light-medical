import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { ServicesNav } from "@/components/services-nav";
import { servicesHubContent, type ServicesHubContent } from "@/lib/cms/content/services-hub";
import { BUSINESS, SITE_URL } from "@/lib/site";

export function ServicesPage({ content = servicesHubContent }: { content?: ServicesHubContent }) {
  const SERVICES = content.services;
  const JUMP = SERVICES.map((item) => ({
    id: item.id,
    label: item.id === "weight-loss" ? content.weightLabel : item.title,
  }));
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/services/#webpage`,
    url: `${SITE_URL}/services/`,
    name: content.seoName,
    description: content.seoDescription,
  };


  return (
    <div className="hub">
      <JsonLd graphs={[pageSchema]} />

      <section className="hub-hero">
        <div className="wrap hub-hero-grid">
          <div className="hub-hero-copy">
            <p className="hub-kicker">
              {content.kicker} · {BUSINESS.addressLocality}, {BUSINESS.addressRegion}
            </p>
            <h1>{content.h1}</h1>
            <p className="hub-lead">
              <span>{content.leadEm}</span> {content.lead}
            </p>
            <p className="hub-actions">
              <Link href={content.primaryHref} className="btn btn-gradient">
                {content.primaryCta}
              </Link>
              <a href={content.secondaryHref} className="btn btn-ghost">
                {content.secondaryCta}
              </a>
            </p>
          </div>
          <figure className="hub-hero-figure">
            <img
              src={content.heroImage}
              alt={content.heroAlt}
              width={808}
              height={515}
            />
            <ul className="hub-tags">
              {content.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </figure>
        </div>
      </section>

      <section className="hub-snapshot" aria-label="Clinic snapshot">
        <div className="wrap">
          <ul className="hub-facts">
            {content.facts.map((fact) => (
              <li key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServicesNav items={JUMP} />

      {SERVICES.map((item, index) => (
        <section
          className={`hub-block${index % 2 ? " is-flip is-alt" : ""}${item.tone === "dark" ? " is-dark" : ""}`}
          id={item.id}
          key={item.id}
        >
          <div className="wrap hub-block-grid">
            <figure>
              <img src={item.src} alt={item.alt} width={640} height={480} />
            </figure>
            <div>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <p className="hub-kicker hub-kicker-brand">{item.kicker}</p>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {(() => {
                const extras =
                  "extras" in item
                    ? (item.extras as { href: string; label: string }[] | undefined)
                    : undefined;
                return extras ? (
                <p className="hub-pair">
                  {extras.map((extra) => (
                    <Link key={extra.href} href={extra.href}>
                      {extra.label}
                    </Link>
                  ))}
                </p>
                ) : (
                <Link href={item.href}>{content.learnMore}</Link>
                );
              })()}
            </div>
          </div>
        </section>
      ))}

      <section className="hub-cta">
        <div className="wrap hub-cta-grid">
          <div>
            <h2>{content.ctaTitle}</h2>
            <p>{content.ctaBody}</p>
            <Link href={content.ctaHref} className="btn btn-gradient">
              {content.ctaLabel}
            </Link>
          </div>
          <div className="hub-cta-contact">
            <p className="hub-kicker">{content.callKicker}</p>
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
