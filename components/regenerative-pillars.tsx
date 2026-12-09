import Link from "next/link";

/**
 * Three-pillar regenerative section, layout-adapted from the client's reference
 * (regenerativerevival.com) but written for One Light Medical: in-clinic
 * Amarillo care, no in-home or telehealth claims, no efficacy promises.
 * TODO: client review on all pillar copy.
 */

import { homePillars, type HomePillar } from "@/lib/cms/content/pillars";

export function RegenerativePillars({
  titleAs = "h2",
  pillars = homePillars,
  eyebrow = "What we do: three pillars",
  title = "Regenerative Medicine",
  cta = "Get Started",
}: {
  titleAs?: "h1" | "h2"
  pillars?: readonly HomePillar[]
  eyebrow?: string
  title?: string
  cta?: string
}) {
  const PILLARS = pillars;
  const Title = titleAs;
  const PillarTitle = titleAs === "h1" ? "h2" : "h3";

  return (
    <section className="regen" id="regen">
      <header className="regen-head wrap">
        <div>
          <p className="regen-eyebrow">{eyebrow}</p>
          <Title>{title}</Title>
        </div>
        <span className="regen-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </header>

      {PILLARS.map((pillar) => (
        <article className="regen-pillar wrap" key={pillar.id} id={pillar.id}>
          <figure className="regen-figure">
            <img src={pillar.src} alt={pillar.alt} width={1080} height={1080} />
            <span className="regen-index" aria-hidden="true">
              {pillar.index}
            </span>
            <ul className="regen-tags">
              {pillar.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </figure>

          <div className="regen-copy">
            <span className="regen-watermark" aria-hidden="true">
              {pillar.index.replace(/^0/, "")}
            </span>
            <p className="regen-kicker">{pillar.kicker}</p>
            <PillarTitle>
              {pillar.before}
              <em>{pillar.accent}</em>
              {pillar.after}
            </PillarTitle>
            <p className="regen-body">{pillar.body}</p>
            <ul className="regen-points">
              {pillar.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {pillar.note ? <p className="regen-note">{pillar.note}</p> : null}
            <Link href="/contact/" className="btn btn-gradient regen-cta">
              {cta}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
