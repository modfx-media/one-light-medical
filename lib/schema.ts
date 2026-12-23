import { blogCoverOrFallback } from "@/lib/blog-covers";
import { getRouteByPath } from "@/lib/content";
import { toPublicPath } from "@/lib/cms/path";
import type { RoutedContent } from "@/lib/cms/query";
import { getEntryByPath } from "@/lib/route-map";
import { BUSINESS, SITE_URL, SOCIAL_LINKS, SERVICE_NAV } from "@/lib/site";

/**
 * Sitewide MedicalOrganization markup stays in the root layout. Per-route
 * graphs are built here from verified clinic facts and route-map titles,
 * rather than replaying harvested Rank Math JSON-LD.
 */

const MEDICAL_ORGANIZATION_ID = `${SITE_URL}/#organization`;
const MEDICAL_CLINIC_ID = `${SITE_URL}/#clinic`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PUBLISHER_ID = `${SITE_URL}/#publisher`;
const REVIEWER_ID = `${SITE_URL}/#josh-nelson`;

const CLINIC_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "09:00",
    closes: "12:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "15:00",
    closes: "17:30",
  },
] as const;

const CLINIC_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: BUSINESS.streetAddress,
  addressLocality: BUSINESS.addressLocality,
  addressRegion: BUSINESS.addressRegion,
  postalCode: BUSINESS.postalCode,
  addressCountry: "US",
} as const;

/**
 * The MedicalOrganization block the legacy site serves on the home page only.
 * It is hoisted into the root layout so the NAP and the eight-service offer
 * catalog are present sitewide. Patient reviews stay on the page as visible
 * testimonials; they are not emitted as self-serving Review or AggregateRating
 * markup about One Light Medical.
 */
export function getMedicalOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
      "@type": "MedicalOrganization",
      "@id": MEDICAL_ORGANIZATION_ID,
      name: BUSINESS.name,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${BUSINESS.logo}`,
      image: `${SITE_URL}${BUSINESS.logo}`,
      telephone: "+1-806-334-3117",
      email: BUSINESS.email,
      sameAs: SOCIAL_LINKS.map((link) => link.href),
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.streetAddress,
        addressLocality: BUSINESS.addressLocality,
        addressRegion: BUSINESS.addressRegion,
        postalCode: BUSINESS.postalCode,
        addressCountry: "US",
      },
      openingHoursSpecification: [...CLINIC_HOURS],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Medical Services",
        // These labels already match the legacy OfferCatalog entries exactly.
        itemListElement: SERVICE_NAV.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.label },
        })),
      },
      },
    ],
  };
}

function absoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

function mediaUrl(value: unknown): string | null {
  if (value && typeof value === "object" && "url" in value && typeof value.url === "string") {
    const url = value.url.trim();
    return url || null;
  }
  return null;
}

function mediaAlt(value: unknown): string | null {
  if (value && typeof value === "object" && "alt" in value && typeof value.alt === "string") {
    const alt = value.alt.trim();
    return alt || null;
  }
  return null;
}

function latestDate(...values: Array<string | null | undefined>): string | undefined {
  let best: { value: string; time: number } | undefined;
  for (const value of values) {
    if (!value) continue;
    const time = Date.parse(value);
    if (!Number.isFinite(time)) continue;
    if (!best || time > best.time) best = { value, time };
  }
  return best?.value;
}

/** CMS fields that harvested route-map data cannot supply for CMS-only posts. */
export type PageSchemaSource = {
  collection?: "pages" | "posts";
  title?: string | null;
  h1?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  imageAlt?: string | null;
  datePublished?: string | null;
  dateModified?: string | null;
};

export function schemaSourceFromRouted(routed: RoutedContent): PageSchemaSource {
  const doc = routed.doc;
  const image = doc.meta?.image;
  return {
    collection: routed.collection,
    title: doc.meta?.title || doc.title,
    h1: doc.h1 || doc.title,
    description: doc.meta?.description,
    imageUrl: mediaUrl(image),
    imageAlt: mediaAlt(image) || doc.h1 || doc.title,
    datePublished: doc.publishedAt || doc.sourceUpdatedAt,
    dateModified: latestDate(doc.updatedAt, doc.sourceUpdatedAt, doc.publishedAt),
  };
}

function clinicLogoUrl(): string {
  return absoluteUrl(BUSINESS.logo);
}

function publisherNode() {
  return {
    "@type": "Organization",
    "@id": PUBLISHER_ID,
    name: BUSINESS.name,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: clinicLogoUrl(),
    },
  };
}

function medicalClinicNode() {
  return {
    "@type": "MedicalClinic",
    "@id": MEDICAL_CLINIC_ID,
    name: BUSINESS.name,
    url: `${SITE_URL}/`,
    logo: clinicLogoUrl(),
    image: clinicLogoUrl(),
    telephone: "+1-806-334-3117",
    email: BUSINESS.email,
    sameAs: SOCIAL_LINKS.map((link) => link.href),
    address: CLINIC_ADDRESS,
    openingHoursSpecification: [...CLINIC_HOURS],
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: BUSINESS.name,
    publisher: { "@id": PUBLISHER_ID },
    inLanguage: "en-US",
  };
}

/**
 * Brock confirmed Dr. Josh Nelson as the medical reviewer. The name matches
 * the About page. No credential suffix is added, because the site does not
 * print one next to his name.
 */
function reviewerNode() {
  return {
    "@type": "Person",
    "@id": REVIEWER_ID,
    name: "Dr. Josh Nelson",
    url: `${SITE_URL}/about-us/`,
    worksFor: { "@id": MEDICAL_CLINIC_ID },
  };
}

/**
 * Native JSON-LD for a single route: MedicalClinic plus WebPage, and
 * BlogPosting on blog posts. Author and publisher stay the Organization
 * "One Light Medical". Blog posts set reviewedBy to Dr. Josh Nelson.
 */
export function getPageSchema(path: string, source?: PageSchemaSource): unknown[] {
  const publicPath = toPublicPath(path);
  const entry = getEntryByPath(publicPath);
  const route = getRouteByPath(publicPath);
  if (!entry && !route && !source) return [];

  const url = `${SITE_URL}${publicPath}`;
  const name =
    source?.title || entry?.title || route?.meta.title || source?.h1 || route?.h1 || BUSINESS.name;
  const description =
    source?.description || entry?.metaDescription || route?.meta.description || undefined;
  const harvestedImage = entry?.ogImage || route?.meta.openGraph?.image || undefined;
  const datePublished =
    source?.datePublished || entry?.publishedTime || route?.dates.datePublished || undefined;
  const dateModified =
    latestDate(
      source?.dateModified,
      entry?.modifiedTime,
      route?.dates.dateModified,
      datePublished,
    ) || undefined;
  const isPost =
    source?.collection === "posts" || entry?.type === "post" || route?.type === "post";
  const image = isPost
    ? blogCoverOrFallback(
        publicPath,
        source?.imageUrl || harvestedImage,
        source?.imageAlt || entry?.h1 || source?.h1,
      ).src
    : harvestedImage || source?.imageUrl || undefined;
  const webpageId = `${url}#webpage`;

  const webpage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": webpageId,
    url,
    name,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": MEDICAL_CLINIC_ID },
    inLanguage: "en-US",
  };
  if (description) webpage.description = description;
  if (datePublished) webpage.datePublished = datePublished;
  if (dateModified) webpage.dateModified = dateModified;
  if (image) webpage.primaryImageOfPage = { "@id": absoluteUrl(image) };

  const graph: Record<string, unknown>[] = [
    publisherNode(),
    medicalClinicNode(),
    websiteNode(),
    webpage,
  ];

  if (image) {
    graph.splice(3, 0, {
      "@type": "ImageObject",
      "@id": absoluteUrl(image),
      url: absoluteUrl(image),
    });
  }

  if (isPost) {
    graph.push(reviewerNode());
    const article: Record<string, unknown> = {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: source?.h1 || entry?.h1 || route?.h1 || name,
      name,
      url,
      author: { "@id": PUBLISHER_ID },
      publisher: { "@id": PUBLISHER_ID },
      reviewedBy: { "@id": REVIEWER_ID },
      mainEntityOfPage: { "@id": webpageId },
      isPartOf: { "@id": webpageId },
      inLanguage: "en-US",
    };
    if (description) article.description = description;
    if (datePublished) article.datePublished = datePublished;
    if (dateModified) article.dateModified = dateModified;
    if (image) article.image = { "@id": absoluteUrl(image) };
    graph.push(article);
  }

  return [
    {
      "@context": "https://schema.org",
      "@graph": graph,
    },
  ];
}
