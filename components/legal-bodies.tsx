import { Fragment } from "react";

import { LegalClinicClose, LegalPage } from "@/components/legal-page";
import {
  privacyContent,
  termsContent,
  withClinicName,
  type PrivacyContent,
  type TermsContent,
} from "@/lib/cms/content/legal";
import { BUSINESS } from "@/lib/site";

export function PrivacyBody({ content = privacyContent }: { content?: PrivacyContent }) {
  return (
    <LegalPage kicker={content.kicker} title={content.title} updated={content.updated}>
      <p>{withClinicName(content.intro, BUSINESS.name)}</p>

      <h2>{content.whoTitle}</h2>
      <p>
        {BUSINESS.name} {content.whoLead} {BUSINESS.streetAddress}, {BUSINESS.addressLocality},{" "}
        {BUSINESS.addressRegion} {BUSINESS.postalCode}. {content.whoReach}{" "}
        <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> {content.whoOr}{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>

      {content.sections.map((section) => (
        <Fragment key={section.heading}>
          <h2>{section.heading}</h2>
          {section.lead ? <p>{section.lead}</p> : null}
          {section.items ? (
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {section.after ? <p>{section.after}</p> : null}
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{withClinicName(paragraph, BUSINESS.name)}</p>
          ))}
        </Fragment>
      ))}

      <LegalClinicClose />
    </LegalPage>
  );
}

export function TermsBody({ content = termsContent }: { content?: TermsContent }) {
  return (
    <LegalPage kicker={content.kicker} title={content.title} updated={content.updated}>
      <p>{withClinicName(content.intro, BUSINESS.name)}</p>

      <h2>{content.clinicTitle}</h2>
      <p>
        {BUSINESS.name} {content.clinicLead} {BUSINESS.streetAddress},{" "}
        {BUSINESS.addressLocality}, {BUSINESS.addressRegion} {BUSINESS.postalCode}. {content.clinicAfter}
      </p>

      {content.sections.map((section) => (
        <Fragment key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{withClinicName(paragraph, BUSINESS.name)}</p>
          ))}
        </Fragment>
      ))}

      <LegalClinicClose />
    </LegalPage>
  );
}
