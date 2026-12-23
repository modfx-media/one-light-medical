type Pillar = {
  id: string
  href: string
  kicker: string
  title: string
  copy: string
  points: readonly string[]
  note?: string
  src: string
  alt: string
  graph: readonly { label: string; weight: number }[]
}

const PILLARS: readonly Pillar[] = [
  {
    id: "stem-cell",
    href: "/stem-cell/",
    kicker: "Pillar 01",
    title: "Stem Cells",
    copy: "A regenerative option we may discuss for joint and soft-tissue concerns, after a candidacy exam rather than as a first-line promise.",
    points: [
      "Pain or reduced mobility in joints and soft tissue",
      "Patients weighing options before surgery",
      "Care planned after a consult, not a one-size protocol",
    ],
    note: "Not every joint is a candidate. If yours is not, we will say so on the consult and help you understand the next step.",
    src: "/images/home/card-stem-cells.jpg",
    alt: "A clinician administering a regenerative injection at a patient's knee",
    graph: [
      { label: "Joints", weight: 1 },
      { label: "Soft tissue", weight: 0.82 },
      { label: "Before surgery", weight: 0.7 },
    ],
  },
  {
    id: "whartons-jelly",
    href: "/whartons-jelly/",
    kicker: "Pillar 02",
    title: "Wharton's Jelly",
    copy: "An umbilical-cord tissue matrix used in some regenerative protocols. Your clinician will explain whether it belongs in your plan.",
    points: [
      "Discussed only when it fits the exam and imaging",
      "Paired with the rest of your regenerative plan",
      "No stand-alone outcome is promised from the product alone",
    ],
    src: "/images/home/card-whartons-jelly.jpg",
    alt: "A clinician administering an injection during a regenerative treatment",
    graph: [
      { label: "Exam first", weight: 1 },
      { label: "Imaging fit", weight: 0.78 },
      { label: "Paired plan", weight: 0.86 },
    ],
  },
  {
    id: "exosomes",
    href: "/why-exosomes/",
    kicker: "Pillar 03",
    title: "Why Exosomes",
    copy: "Signaling support we may include as part of a broader regenerative plan, not as a stand-alone treatment promise.",
    points: [
      "Considered alongside stem cell and tissue-matrix options",
      "Reviewed against your history and goals in clinic",
      "Always optional. The consult decides, not the webpage",
    ],
    note: "This is clinician-led care in Amarillo, not a mail-order protocol or a subscription.",
    src: "/images/home/card-exosomes.webp",
    alt: "A person holding their shoulder, representing joint discomfort regenerative care can address",
    graph: [
      { label: "Alongside", weight: 0.88 },
      { label: "History", weight: 1 },
      { label: "Optional", weight: 0.64 },
    ],
  },
];


const STEPS = [
  {
    title: "Share what you are dealing with",
    copy: "Tell us where it hurts, how long it has been going on, and what you have already tried.",
  },
  {
    title: "Candidacy exam in Amarillo",
    copy: "A clinician reviews your history and exam findings before anyone talks about a product or protocol.",
  },
  {
    title: "A plan, not a one-size offer",
    copy: "If a treatment belongs in your plan, we will say why. If it does not, we will say that too.",
  },
] as const;


export const regenerativeContent = {
  kicker: "Three pillars",
  h1: "Regenerative Medicine",
  lead: "Stem cell, Wharton’s Jelly, and exosome options are discussed in clinic after a candidacy exam. Nothing here is promised from a product name alone.",
  primaryCta: "Book An Appointment",
  primaryHref: "/contact/",
  secondaryCta: "See the three pillars",
  secondaryHref: "#pillars",
  heroImage: "/images/hero-regenerative-placeholder.png",
  heroAlt: "Cellular illustration representing regenerative medicine",
  graphsKicker: "Equal weight in the conversation",
  graphsTitle: "Three pillars. One consult decides.",
  graphsLead: "The rings fill as you read. They are not success rates. They mark that each option sits at the same table until the exam says otherwise.",
  navLabel: "Jump to a regenerative pillar",
  learnMore: "Learn more",
  stepsKicker: "In clinic",
  stepsTitle: "How a consult works",
  ctaTitle: "Ready to talk this through in clinic?",
  ctaBody: "Book a consult at One Light Medical in Amarillo. We will help you understand which regenerative options, if any, belong in a plan for your joints and your goals.",
  ctaLabel: "Book An Appointment",
  ctaHref: "/contact/",
  callKicker: "Call the clinic",
  seoName: "Regenerative Medicine in Amarillo, TX | One Light Medical",
  seoDescription: "Stem cell, Wharton's Jelly, and exosome options at One Light Medical in Amarillo. Honest candidacy, clinic-based regenerative care.",
  pillars: PILLARS,
  steps: STEPS,
}

export type RegenerativeContent = typeof regenerativeContent
