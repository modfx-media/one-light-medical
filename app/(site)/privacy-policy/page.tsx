import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { JsonLd } from "@/components/json-ld";
import { LegalClinicClose, LegalPage } from "@/components/legal-page";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/metadata";
import { getPageSchema } from "@/lib/schema";
import { BUSINESS } from "@/lib/site";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/privacy-policy", buildMetadata("/privacy-policy/"));
}

export default function Page() {
  return (
    <CMSRoute path="/privacy-policy">
    <JsonLd graphs={getPageSchema("/privacy-policy/")} />
    <LegalPage kicker="Legal" title="Privacy Policy" updated="December 31, 2026">
      <p>
        This page explains how {BUSINESS.name} handles information you share with the clinic
        through this website. Care is provided in person at our Amarillo clinic. We do not
        operate a telehealth practice or a nationwide mail-order service.
      </p>

      <h2>Who we are</h2>
      <p>
        {BUSINESS.name} is a clinic at {BUSINESS.streetAddress}, {BUSINESS.addressLocality},{" "}
        {BUSINESS.addressRegion} {BUSINESS.postalCode}. You can reach us at{" "}
        <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> or{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>

      <h2>Information we collect</h2>
      <p>When you use this site or contact us, we may receive:</p>
      <ul>
        <li>Your name, phone number, email address, and the message you send through the contact form</li>
        <li>Appointment or paperwork details you choose to share with the clinic</li>
        <li>Basic technical data such as browser type, referring page, and general location, used to keep the site working</li>
      </ul>
      <p>
        We do not ask you to enter payment card details on this website. Clinical records from a
        visit are kept as part of your care at the clinic, not as a public website profile.
      </p>

      <h2>How we use it</h2>
      <p>We use the information you send so we can:</p>
      <ul>
        <li>Answer questions and schedule visits at the Amarillo clinic</li>
        <li>Follow up on a consultation or existing care plan</li>
        <li>Send a reply if you sign up to stay in the loop</li>
        <li>Keep the website secure and understand which pages people use</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Forms and clinic software</h2>
      <p>
        The contact form on this site is hosted by our clinic software provider so the message
        reaches the team. That provider processes the details you type so we can respond. If you
        prefer not to use the form, call or email the clinic instead.
      </p>

      <h2>Sharing</h2>
      <p>
        We share information only when it is needed to run the clinic, answer your request, meet
        a legal duty, or protect a person from serious harm. We do not share inquiry details for
        advertising networks.
      </p>

      <h2>SMS / Text Messaging</h2>
      <p>
        You can opt in to receive text messages from One Light Medical by checking the SMS consent
        box on our website contact form. You can opt out at any time by replying STOP, or reply HELP
        for help.
      </p>
      <p>
        No mobile information will be shared with third parties or affiliates for marketing or
        promotional purposes. Text messaging opt-in data and consent will not be shared with any
        third parties.
      </p>

      <h2>Cookies &amp; Tracking</h2>
      <p>
        Our website uses cookies and similar technologies to keep the site working, understand how
        visitors use our pages, and measure advertising. You can control cookies through your
        browser settings.
      </p>

      <h2>Data Security</h2>
      <p>We use reasonable administrative, technical, and physical safeguards, including encrypted connections and access controls, to protect the information you share with us. No method of transmission or storage is 100% secure, but we work to protect your information and limit access to staff who need it.</p>

      <h2>How long we keep it</h2>
      <p>
        Inquiry messages are kept long enough to respond and, when needed, to open a chart for a
        visit. Clinical records follow the retention rules that apply to a Texas medical clinic.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what inquiry information we have, ask us to correct it, or ask us to stop
        using an email address for clinic updates. Some records from a visit have to be kept for
        legal and clinical reasons even after a marketing preference changes.
      </p>

      <h2>Children</h2>
      <p>
        This website is written for adults considering care at the clinic. We do not knowingly
        collect personal information from children through the contact form.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, we will update the date at the top of this page. Continued use
        of the site after an update means the revised page applies to new inquiries.
      </p>

      <LegalClinicClose />
    </LegalPage>
    </CMSRoute>
  );
}
