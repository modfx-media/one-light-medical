import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { aboutContent, type AboutContent } from "@/lib/cms/content/about";
import erinPhoto from "@/images/dr-erin.png";
import { BUSINESS } from "@/lib/site";
import { getPageSchema } from "@/lib/schema";

function photoSrc(src: string) {
  return src === "asset:dr-erin" ? erinPhoto.src : src;
}

export function AboutPage({ content = aboutContent }: { content?: AboutContent }) {
  return (
    <div className="about">
      <JsonLd graphs={getPageSchema("/about-us/")} />

      <section className="about-hero">
        <div className="wrap about-hero-grid">
          <div className="about-hero-copy">
            <p className="about-kicker">
              {content.kickerPrefix} · {BUSINESS.addressLocality}, {BUSINESS.addressRegion}
            </p>
            <h1>{content.h1}</h1>
            <p className="about-lead">{content.lead}</p>
            <p className="about-actions">
              <Link href={content.primaryHref} className="btn btn-gradient">
                {content.primaryCta}
              </Link>
              <Link href={content.secondaryHref} className="btn btn-ghost">
                {content.secondaryCta}
              </Link>
            </p>
          </div>
          <figure className="about-hero-figure">
            <img src={content.heroImage} alt={content.heroAlt} width={808} height={515} />
            <ul className="about-tags">
              {content.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </figure>
        </div>
      </section>

      <section className="about-snapshot" aria-label="Clinic snapshot">
        <div className="wrap">
          <ul className="about-facts">
            {content.facts.map((fact) => (
              <li key={fact.label}>
                <strong>{fact.label}</strong>
                <span>{fact.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-welcome">
        <div className="wrap about-welcome-grid">
          <div className="about-prose">
            <p className="about-kicker about-kicker-brand">{content.focusKicker}</p>
            <h2>{content.welcomeTitle}</h2>
            {content.welcome.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <aside className="about-notes">
            <dl>
              <div>
                <dt>{content.notes[0].label}</dt>
                <dd>
                  {BUSINESS.streetAddress}
                  <br />
                  {BUSINESS.addressLocality}, {BUSINESS.addressRegion} {BUSINESS.postalCode}
                </dd>
              </div>
              {content.notes.slice(1).map((note) => (
                <div key={note.label}>
                  <dt>{note.label}</dt>
                  <dd>{note.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="about-people">
        <div className="wrap">
          <header className="about-section-head">
            <p className="about-kicker about-kicker-brand">{content.peopleKicker}</p>
            <h2>{content.peopleTitle}</h2>
          </header>
          <ul className="about-bios">
            {content.team.map((member) => (
              <li key={member.name}>
                <article className="about-bio">
                  <figure>
                    <img
                      className={member.photoClass}
                      src={photoSrc(member.src)}
                      alt={member.alt}
                      width={640}
                      height={720}
                    />
                    <figcaption>
                      <p className="about-role">{member.role}</p>
                      <h3>{member.name}</h3>
                    </figcaption>
                  </figure>
                  <p>{member.copy}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-expect">
        <div className="wrap">
          <header className="about-section-head">
            <p className="about-kicker about-kicker-brand">{content.expectKicker}</p>
            <h2>{content.expectTitle}</h2>
          </header>
          <ol className="about-values">
            {content.values.map((value, index) => (
              <li key={value.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-cta">
        <div className="wrap about-cta-grid">
          <div>
            <h2>{content.ctaTitle}</h2>
            <p>{content.ctaBody}</p>
            <Link href={content.ctaHref} className="btn btn-gradient">
              {content.ctaLabel}
            </Link>
          </div>
          <div className="about-cta-contact">
            <p className="about-kicker">{content.callKicker}</p>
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
