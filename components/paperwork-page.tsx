import Link from "next/link";

import { IntakeFormModal } from "@/components/intake-form-modal";
import { JsonLd } from "@/components/json-ld";
import { paperworkContent, type PaperworkContent } from "@/lib/cms/content/paperwork";
import { BUSINESS } from "@/lib/site";
import { getPageSchema } from "@/lib/schema";

export function PaperworkPage({ content = paperworkContent }: { content?: PaperworkContent }) {
  return (
    <div className="paper">
      <JsonLd graphs={getPageSchema("/patient-paperwork/")} />

      <section className="paper-hero">
        <div className="wrap paper-hero-grid">
          <div className="paper-hero-copy">
            <p className="paper-kicker">{content.kicker}</p>
            <h1>{content.h1}</h1>
            <p className="paper-lead">{content.lead}</p>
            <p className="paper-actions">
              <Link href={content.primaryHref} className="btn btn-gradient">
                {content.primaryCta}
              </Link>
              <a href={BUSINESS.phoneHref} className="btn btn-ghost">
                {content.callPrefix} {BUSINESS.phone}
              </a>
            </p>
          </div>
          <figure className="paper-hero-figure">
            <img
              src={content.image}
              alt={content.imageAlt}
              width={514}
              height={396}
            />
          </figure>
        </div>
      </section>

      <section className="paper-forms">
        <div className="wrap">
          <header className="paper-section-head">
            <p className="paper-kicker paper-kicker-brand">{content.prepareKicker}</p>
            <h2>{content.formsTitle}</h2>
            <p>{content.formsBody}</p>
          </header>

          <div className="paper-form-action">
            <IntakeFormModal label={content.intakeLabel} title={content.intakeTitle} />
          </div>
        </div>
      </section>

      <section className="paper-pay">
        <div className="wrap">
          <header className="paper-section-head">
            <p className="paper-kicker paper-kicker-brand">{content.payKicker}</p>
            <h2>{content.payTitle}</h2>
          </header>
          <ul className="paper-pay-list">
            {content.payments.map((item) => (
              <li key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="paper-cta">
        <div className="wrap paper-cta-grid">
          <div>
            <h2>{content.ctaTitle}</h2>
            <p>{content.ctaBody}</p>
            <Link href={content.ctaHref} className="btn btn-gradient">
              {content.ctaLabel}
            </Link>
          </div>
          <div className="paper-cta-contact">
            <p className="paper-kicker">{content.callKicker}</p>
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
