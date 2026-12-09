import faqs from "@/content/faqs.json"
import { homePillars } from "@/lib/cms/content/pillars"

const REASONS = [
  {
    title: "Comprehensive Pain Relief",
    copy: "Our tailored treatments target a range of conditions, from knee and hip pain to complex joint degeneration.",
    src: "/images/home/why-comprehensive-pain-relief.webp",
    alt: "An older couple sitting close together and smiling",
  },
  {
    title: "Non-Surgical Solutions",
    copy: "We specialize in non-invasive regenerative medicine, alongside complementary care such as SoftWave and spinal decompression.",
    src: "/images/home/why-non-surgical-solutions.webp",
    alt: "A clinician examining a patient's knee",
  },
  {
    title: "Experienced & Compassionate Team",
    copy: "Our skilled practitioners prioritize your well-being, offering dedicated support and advanced care to help you heal and thrive.",
    src: "/images/home/why-experienced-team.webp",
    alt: "Two One Light Medical practitioners in the clinic",
  },
] as const;

interface ServiceItem {
  href: string;
  title: string;
  copy: string;
  src: string;
  alt: string;
  id?: string;
}

interface ServiceGroup {
  heading: string | null;
  items: readonly ServiceItem[];
}

/* Remaining homepage services keep the approved card treatment.
   Regenerative lives in the three-pillar section above this band.
   Auto Injury Relief and Chiropractic are intentionally omitted here. */
const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    heading: null,
    items: [
      {
        href: "/weight-loss/",
        title: "Weight Loss & Red Light Therapy",
        copy: "Medically guided weight loss paired with red light to support metabolism and comfort.",
        src: "/images/home/card-red-light-therapy.webp",
        alt: "A red light therapy bed used alongside medically guided weight-loss care",
      },
      {
        href: "/spinal-decompression/",
        title: "Spinal Decompression",
        copy: "Relieve pressure on spinal discs and ease back pain",
        src: "/images/home/card-spinal-decompression.webp",
        alt: "A practitioner's hands assessing a patient's spine",
      },
      {
        href: "/softwave-trt-treatment/",
        title: "SoftWave Therapy",
        copy: "Non-invasive acoustic wave therapy to stimulate natural tissue healing and reduce joint discomfort.",
        src: "/images/home/card-softwave-therapy.webp",
        alt: "Close-up of a practitioner's hands cupped together",
      },
    ],
  },
];

// Figma balances each caption by hand, so the breaks are part of the design
// rather than a consequence of the box width. They collapse on mobile.
const OUTCOMES = [
  {
    value: 85,
    note: [
      "Target Outcome: Up to 85% of",
      "patients report significant pain",
      "reduction without surgery.",
    ],
  },
  {
    value: 90,
    note: [
      "Target Outcome: 90% faster",
      "recovery times using advanced",
      "SoftWave and Red Light",
      "therapies.",
    ],
  },
  {
    value: 78,
    note: [
      "Target Outcome: 78% of our",
      "active patients are 50+ managing",
      "degenerative joint changes and",
      "arthritis.",
    ],
  },
  {
    value: 100,
    note: [
      "Target Outcome: 100%",
      "customized treatment plans",
      "combining IV therapy, weight loss,",
      "and regenerative medicine.",
    ],
  },
] as const;


export const homeContent = {
  heroImage: "/images/hero-regenerative-placeholder.png",
  heroAlt: "Cellular illustration representing regenerative medicine",
  heroLead: "Find Lasting",
  heroLine: "Regenerative Medicine",
  heroTail: "for Joint Pain",
  heroBody: "At One Light Medical, we lead with regenerative medicine, non-surgical care that targets the source of joint pain, restores mobility, and helps you reclaim an active, pain-free life. Stem cell therapy is one option we may discuss when it fits your plan.",
  primaryCta: "Book Regenerative Care",
  primaryHref: "/contact/",
  secondaryCta: "Explore Regenerative Care",
  secondaryHref: "/#regen",
  pillarEyebrow: "What we do: three pillars",
  pillarTitle: "Regenerative Medicine",
  pillarCta: "Get Started",
  pillars: homePillars,
  backdrop: "/images/home/services-backdrop.webp",
  commitment: [
    "At One Light Medical, we’re",
    "committed to providing",
    "compassionate, non-surgical care",
    "that truly makes a difference.",
  ],
  commitmentBody: "Trust us to provide the care, expertise, and encouragement you need to thrive.",
  learnMore: "Learn More",
  whyTitle: "Why One Light Medical Is the Right Choice for Your Pain Relief Journey",
  whyPrimary: "Book An Appointment",
  whyPrimaryHref: "/contact/",
  whySecondary: "View All Services",
  whySecondaryHref: "/services/",
  ivImage: "/images/home/iv-therapy-backdrop.webp",
  ivTitle: ["IV Therapy to Support", "Cellular Healing"],
  ivBody: "While our primary focus is restoring joint function through advanced regenerative medicine, optimal healing requires a strong internal foundation. Our specialized IV Hydration & Nutrient Therapy delivers essential vitamins, antioxidants, and hydration directly into your bloodstream.",
  ivPrimary: "Book An Appointment",
  ivPrimaryHref: "/contact/",
  ivSecondary: "Learn More",
  ivSecondaryHref: "/about-us/",
  restoreImage: "/images/home/restore-right.webp",
  restoreMark: "/images/logos/white-logo.png",
  restoreTitle: ["Restore, Revive, Reclaim", "Your Health"],
  restoreBody: "At One Light Medical, we specialize in non-surgical, natural treatments that provide lasting relief and promote whole-body wellness. Our advanced therapies go beyond masking symptoms, targeting the root causes of pain to support real healing and improved mobility. With a compassionate team dedicated to your well-being, we’re here to help you regain control over your health and live a pain-free, vibrant life.",
  restorePrimary: "Book An Appointment",
  restorePrimaryHref: "/contact/",
  restoreSecondary: "Learn More",
  restoreSecondaryHref: "/about-us/",
  outcomesTitle: ["Restoring Mobility & Quality of", "Life Through Integrated Care"],
  outcomesBody: "By leading with regenerative medicine and pairing it with targeted care such as spinal decompression and red light therapy, and stem cell therapy when it belongs in the plan, we help patients address chronic joint pain, support damaged tissue, and regain long-term mobility.",
  reviewsTitleLead: "What They’re Talking",
  reviewsTitleRest: "About Our Center?",
  reviewsIntro: "Five-star patient experiences published on Google, shown in their own words.",
  reviewsViewAll: "View all Google reviews",
  reviewsFallback: "5-star reviews",
  faqTitle: "Frequently Asked Questions",
  faqs: faqs.items,
  closerImage: "/images/home/closer-backdrop.webp",
  closerTitle: ["Ready to Take the Next Step Toward", "a Healthier You?"],
  closerBody: "We provide an integrative approach to regenerative medicine to get you back on the path of a pain-free life. Get started transforming your health today with One Light Medical",
  closerCta: "Book An Appointment",
  closerHref: "/contact/",
  reasons: REASONS,
  serviceGroups: SERVICE_GROUPS,
  outcomes: OUTCOMES,
}
export type HomeContent = typeof homeContent
