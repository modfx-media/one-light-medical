export const privacyContent = {
  kicker: 'Legal',
  title: 'Privacy Policy',
  updated: 'September 4, 2026',
  intro:
    'This page explains how {name} handles information you share with the clinic through this website. Care is provided in person at our Amarillo clinic. We do not operate a telehealth practice or a nationwide mail-order service.',
  whoTitle: 'Who we are',
  whoLead: 'is a clinic at',
  whoReach: 'You can reach us at',
  whoOr: 'or',
  sections: [
    {
      heading: 'Information we collect',
      lead: 'When you use this site or contact us, we may receive:',
      items: [
        'Your name, phone number, email address, and the message you send through the contact form',
        'Appointment or paperwork details you choose to share with the clinic',
        'Basic technical data such as browser type, referring page, and general location, used to keep the site working',
      ],
      after:
        'We do not ask you to enter payment card details on this website. Clinical records from a visit are kept as part of your care at the clinic, not as a public website profile.',
    },
    {
      heading: 'How we use it',
      lead: 'We use the information you send so we can:',
      items: [
        'Answer questions and schedule visits at the Amarillo clinic',
        'Follow up on a consultation or existing care plan',
        'Send a reply if you sign up to stay in the loop',
        'Keep the website secure and understand which pages people use',
      ],
      after: 'We do not sell your personal information.',
    },
    {
      heading: 'Forms and clinic software',
      paragraphs: [
        'The contact form on this site is hosted by our clinic software provider so the message reaches the team. That provider processes the details you type so we can respond. If you prefer not to use the form, call or email the clinic instead.',
      ],
    },
    {
      heading: 'Sharing',
      paragraphs: [
        'We share information only when it is needed to run the clinic, answer your request, meet a legal duty, or protect a person from serious harm. We do not share inquiry details for advertising networks.',
      ],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [
        'Inquiry messages are kept long enough to respond and, when needed, to open a chart for a visit. Clinical records follow the retention rules that apply to a Texas medical clinic.',
      ],
    },
    {
      heading: 'Your choices',
      paragraphs: [
        'You can ask us what inquiry information we have, ask us to correct it, or ask us to stop using an email address for clinic updates. Some records from a visit have to be kept for legal and clinical reasons even after a marketing preference changes.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'This website is written for adults considering care at the clinic. We do not knowingly collect personal information from children through the contact form.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'If this policy changes, we will update the date at the top of this page. Continued use of the site after an update means the revised page applies to new inquiries.',
      ],
    },
  ],
}

export const termsContent = {
  kicker: 'Legal',
  title: 'Terms & Conditions',
  updated: 'September 4, 2026',
  intro:
    'These terms cover use of the {name} website. Visiting the site or sending an inquiry does not create a treatment relationship. Care begins only after the clinic accepts you as a patient and you are seen in Amarillo.',
  clinicTitle: 'Clinic-based care',
  clinicLead: 'provides in-clinic care at',
  clinicAfter:
    'Pages on this site describe services we may discuss after a candidacy exam. They are not an offer of in-home treatment, telehealth, or a mail-order protocol.',
  sections: [
    {
      heading: 'Not medical advice',
      paragraphs: [
        'Content on this website is for general information. It is not a diagnosis, a treatment plan, or a promise that a therapy is right for you. Only a clinician who has examined you can decide what belongs in your plan.',
      ],
    },
    {
      heading: 'No outcome promises',
      paragraphs: [
        'Regenerative and complementary options vary by person. We do not guarantee pain relief, restored function, or any specific result. If a treatment is not a fit, we will say so on the consult.',
      ],
    },
    {
      heading: 'Appointments and inquiries',
      paragraphs: [
        'Sending the contact form, calling, or emailing asks us to reply. It does not reserve a visit until the clinic confirms the time. Please bring current medications and relevant records to your first appointment when you have them.',
      ],
    },
    {
      heading: 'Using the website',
      paragraphs: [
        'Use this site lawfully and do not try to disrupt it, scrape it in a way that burdens the server, or present our content as your own. We may update or remove pages as services and hours change.',
      ],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        'The clinic name, logo, photographs, and written pages belong to {name} or their licensors. You may share a link to a page. You may not copy the site for a competing clinic or a commercial reprint without written permission.',
      ],
    },
    {
      heading: 'Links',
      paragraphs: [
        'Some pages link to maps, social profiles, or clinic software. Those sites have their own terms. We are not responsible for how they handle your visit once you leave this site.',
      ],
    },
    {
      heading: 'Limitation of liability',
      paragraphs: [
        'To the extent the law allows, {name} is not liable for decisions you make from website copy alone, or for outages, form errors, or third-party tools we use to receive messages. This does not limit responsibility for care once you are a patient of the clinic, which is governed by the clinical relationship and applicable law.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'We may revise these terms and will change the date at the top when we do. The current page applies to new use of the site.',
      ],
    },
  ],
}

export type PrivacyContent = typeof privacyContent
export type TermsContent = typeof termsContent

export function withClinicName(text: string, name: string) {
  return text.replaceAll('{name}', name)
}
