import type { Field } from 'payload'

import { PAGE_TEMPLATES } from '@/lib/cms/content/templates'

const text = (name: string): Field => ({ name, type: 'text' })
const area = (name: string): Field => ({ name, type: 'textarea' })
const texts = (name: string, dbName?: string): Field =>
  ({
    name,
    type: 'array',
    ...(dbName ? { dbName } : {}),
    fields: [text('text')],
  }) as Field

const labeled = (name: string): Field => ({
  name,
  type: 'array',
  fields: [text('label'), text('detail')],
})

const titled = (name: string): Field => ({
  name,
  type: 'array',
  fields: [text('title'), area('copy')],
})

const linked = (name: string): Field => ({
  name,
  type: 'array',
  fields: [text('href'), text('label')],
})

function show(template: string) {
  return {
    condition: (_data: unknown, siblingData?: { template?: string | null }) =>
      siblingData?.template === template,
  }
}

const serviceFields: Field[] = [
  text('path'),
  text('slug'),
  text('kicker'),
  text('h1'),
  area('lead'),
  texts('intro'),
  text('understandingTitle'),
  texts('understanding', 'svc_understand'),
  text('src'),
  text('alt'),
  texts('tags'),
  text('symptomsTitle'),
  texts('symptoms'),
  text('whoTitle'),
  texts('who'),
  text('optionsTitle'),
  texts('options'),
  titled('steps'),
  {
    name: 'stats',
    type: 'array',
    fields: [
      { name: 'value', type: 'number' },
      text('suffix'),
      text('label'),
    ],
  },
  text('closerTitle'),
  area('closer'),
  linked('related'),
  text('extraTitle'),
  texts('extra'),
  text('extraHref'),
  text('extraLabel'),
  text('extraImage'),
  text('extraImageAlt'),
  text('seoName'),
  area('seoDescription'),
  { name: 'legacy', type: 'checkbox' },
]

const homeFields: Field[] = [
  text('heroImage'),
  text('heroAlt'),
  text('heroLead'),
  text('heroLine'),
  text('heroTail'),
  area('heroBody'),
  text('primaryCta'),
  text('primaryHref'),
  text('secondaryCta'),
  text('secondaryHref'),
  text('pillarEyebrow'),
  text('pillarTitle'),
  text('pillarCta'),
  {
    name: 'pillars',
    type: 'array',
    dbName: 'home_pillars',
    fields: [
      text('id'),
      text('index'),
      text('kicker'),
      text('accent'),
      text('before'),
      text('after'),
      area('body'),
      texts('tags', 'home_pillar_tags'),
      texts('points', 'home_pillar_pts'),
      area('note'),
      text('src'),
      text('alt'),
    ],
  },
  text('backdrop'),
  texts('commitment'),
  area('commitmentBody'),
  text('learnMore'),
  text('whyTitle'),
  text('whyPrimary'),
  text('whyPrimaryHref'),
  text('whySecondary'),
  text('whySecondaryHref'),
  {
    name: 'reasons',
    type: 'array',
    fields: [text('title'), area('copy'), text('src'), text('alt')],
  },
  {
    name: 'serviceGroups',
    type: 'array',
    dbName: 'home_groups',
    fields: [
      text('heading'),
      {
        name: 'items',
        type: 'array',
        dbName: 'home_group_items',
        fields: [text('href'), text('title'), area('copy'), text('src'), text('alt'), text('id')],
      },
    ],
  },
  text('ivImage'),
  texts('ivTitle'),
  area('ivBody'),
  text('ivPrimary'),
  text('ivPrimaryHref'),
  text('ivSecondary'),
  text('ivSecondaryHref'),
  text('restoreImage'),
  text('restoreMark'),
  texts('restoreTitle'),
  area('restoreBody'),
  text('restorePrimary'),
  text('restorePrimaryHref'),
  text('restoreSecondary'),
  text('restoreSecondaryHref'),
  texts('outcomesTitle'),
  area('outcomesBody'),
  {
    name: 'outcomes',
    type: 'array',
    fields: [{ name: 'value', type: 'number' }, texts('note')],
  },
  text('reviewsTitleLead'),
  text('reviewsTitleRest'),
  area('reviewsIntro'),
  text('reviewsViewAll'),
  text('reviewsFallback'),
  text('faqTitle'),
  {
    name: 'faqs',
    type: 'array',
    fields: [area('q'), area('a')],
  },
  text('closerImage'),
  texts('closerTitle'),
  area('closerBody'),
  text('closerCta'),
  text('closerHref'),
]

const aboutFields: Field[] = [
  text('kickerPrefix'),
  text('h1'),
  area('lead'),
  text('primaryCta'),
  text('primaryHref'),
  text('secondaryCta'),
  text('secondaryHref'),
  text('heroImage'),
  text('heroAlt'),
  texts('tags'),
  labeled('facts'),
  text('focusKicker'),
  text('welcomeTitle'),
  texts('welcome'),
  labeled('notes'),
  text('peopleKicker'),
  text('peopleTitle'),
  {
    name: 'team',
    type: 'array',
    fields: [text('name'), text('role'), text('src'), text('alt'), text('photoClass'), area('copy')],
  },
  text('expectKicker'),
  text('expectTitle'),
  titled('values'),
  text('ctaTitle'),
  area('ctaBody'),
  text('ctaLabel'),
  text('ctaHref'),
  text('callKicker'),
]

const contactFields: Field[] = [
  text('eyebrow'),
  text('h1'),
  area('lead'),
  text('callLabel'),
  text('emailLabel'),
  text('visitLabel'),
  text('formTitle'),
  area('formBody'),
  text('formFallbackLead'),
  text('formFallbackTail'),
  text('questionsTitle'),
  text('hoursTitle'),
  {
    name: 'hours',
    type: 'array',
    fields: [text('days'), text('time')],
  },
  text('followTitle'),
  {
    name: 'form',
    type: 'group',
    fields: [text('id'), text('name'), { name: 'height', type: 'number' }],
  },
]

const blogFields: Field[] = [
  text('crumbHome'),
  text('crumbCurrent'),
  text('badge'),
  text('mastLead'),
  text('mastEm'),
  text('h1'),
  area('lead'),
  text('latest'),
  text('read'),
  text('ctaTitle'),
  area('ctaBody'),
  text('ctaLabel'),
  text('ctaHref'),
  text('callKicker'),
]

const paperworkFields: Field[] = [
  text('kicker'),
  text('h1'),
  area('lead'),
  text('primaryCta'),
  text('primaryHref'),
  text('callPrefix'),
  text('image'),
  text('imageAlt'),
  text('prepareKicker'),
  text('formsTitle'),
  area('formsBody'),
  text('intakeLabel'),
  text('intakeTitle'),
  text('payKicker'),
  text('payTitle'),
  labeled('payments'),
  text('ctaTitle'),
  area('ctaBody'),
  text('ctaLabel'),
  text('ctaHref'),
  text('callKicker'),
]

const regenerativeFields: Field[] = [
  text('kicker'),
  text('h1'),
  area('lead'),
  text('primaryCta'),
  text('primaryHref'),
  text('secondaryCta'),
  text('secondaryHref'),
  text('heroImage'),
  text('heroAlt'),
  text('graphsKicker'),
  text('graphsTitle'),
  area('graphsLead'),
  text('navLabel'),
  text('learnMore'),
  text('stepsKicker'),
  text('stepsTitle'),
  text('ctaTitle'),
  area('ctaBody'),
  text('ctaLabel'),
  text('ctaHref'),
  text('callKicker'),
  text('seoName'),
  area('seoDescription'),
  {
    name: 'pillars',
    type: 'array',
    dbName: 'regen_pillars',
    fields: [
      text('id'),
      text('href'),
      text('kicker'),
      text('title'),
      area('copy'),
      texts('points', 'regen_points'),
      area('note'),
      text('src'),
      text('alt'),
      {
        name: 'graph',
        type: 'array',
        dbName: 'regen_graph',
        fields: [text('label'), { name: 'weight', type: 'number' }],
      },
    ],
  },
  titled('steps'),
]

const servicesFields: Field[] = [
  text('kicker'),
  text('h1'),
  text('leadEm'),
  area('lead'),
  text('primaryCta'),
  text('primaryHref'),
  text('secondaryCta'),
  text('secondaryHref'),
  text('heroImage'),
  text('heroAlt'),
  texts('tags'),
  {
    name: 'facts',
    type: 'array',
    fields: [text('value'), text('label')],
  },
  text('learnMore'),
  text('weightLabel'),
  text('ctaTitle'),
  area('ctaBody'),
  text('ctaLabel'),
  text('ctaHref'),
  text('callKicker'),
  text('seoName'),
  area('seoDescription'),
  {
    name: 'services',
    type: 'array',
    dbName: 'hub_services',
    fields: [
      text('id'),
      text('href'),
      text('kicker'),
      text('title'),
      area('copy'),
      texts('points', 'hub_points'),
      text('src'),
      text('alt'),
      text('tone'),
      { name: 'extras', type: 'array', dbName: 'hub_extras', fields: [text('href'), text('label')] },
    ],
  },
]

const legalSection: Field = {
  name: 'sections',
  type: 'array',
  dbName: 'legal_sections',
  fields: [
    text('heading'),
    area('lead'),
    area('after'),
    texts('items', 'legal_items'),
    texts('paragraphs', 'legal_paras'),
  ],
}

const legalFields: Field[] = [
  text('kicker'),
  text('title'),
  text('updated'),
  area('intro'),
  text('whoTitle'),
  text('whoLead'),
  text('whoReach'),
  text('whoOr'),
  text('clinicTitle'),
  text('clinicLead'),
  area('clinicAfter'),
  legalSection,
]

const legacyFields: Field[] = [
  text('h1'),
  {
    name: 'nodes',
    type: 'array',
    fields: [
      {
        name: 'kind',
        type: 'select',
        options: ['heading', 'paragraph', 'quote', 'list', 'image'],
      },
      { name: 'level', type: 'number' },
      area('text'),
      { name: 'ordered', type: 'checkbox' },
      texts('items'),
      text('src'),
      text('alt'),
    ],
  },
]

function group(name: string, fields: Field[]): Field {
  return {
    name,
    type: 'group',
    admin: show(name),
    fields,
  }
}

export const pageContentField: Field = {
  name: 'pageContent',
  type: 'group',
  label: 'Designed page content',
  admin: {
    description:
      'Optional copy for a designed page. Empty fields keep the designed default. This does not switch the page to the generic block renderer.',
  },
  fields: [
    {
      name: 'template',
      type: 'select',
      options: PAGE_TEMPLATES.map((value) => ({ label: value, value })),
    },
    group('home', homeFields),
    group('about', aboutFields),
    group('contact', contactFields),
    group('blog', blogFields),
    group('regenerative', regenerativeFields),
    group('services', servicesFields),
    group('paperwork', paperworkFields),
    group('legal', legalFields),
    group('service', serviceFields),
    group('legacy', legacyFields),
  ],
}
