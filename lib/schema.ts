import { blogCoverOrFallback } from "@/lib/blog-covers";
import { getRouteByPath } from "@/lib/content";
import { toPublicPath } from "@/lib/cms/path";
import type { RoutedContent } from "@/lib/cms/query";
import { getEntryByPath } from "@/lib/route-map";
import { BUSINESS, SITE_URL, SOCIAL_LINKS, SERVICE_NAV } from "@/lib/site";

/**
 * Sitewide MedicalClinic markup stays in the root layout. Per-route graphs
 * reuse the same clinic @id and add WebPage, breadcrumbs, Service, and
 * BlogPosting from verified clinic facts and route-map titles.
 */

export const MEDICAL_CLINIC_ID = `${SITE_URL}/#clinic`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PUBLISHER_ID = `${SITE_URL}/#publisher`;
export const JOSH_NELSON_ID = `${SITE_URL}/#josh-nelson`;
export const ERIN_NELSON_ID = `${SITE_URL}/#erin-nelson`;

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

const AREA_SERVED = `${BUSINESS.addressLocality}, ${BUSINESS.addressRegion}`;

/** Individual service URLs that should emit a Service node. */
const SERVICE_PATHS = new Set<string>([
  ...SERVICE_NAV.map((service) => service.href),
  "/regenerative/",
  "/red-light-therapy/",
  "/auto-injury/",
  "/chiropractic-care/",
]);

/**
 * Sitewide clinic graph: one MedicalClinic @id, published NAP and hours,
 * and the two named clinicians from /about-us/. Geo coordinates are omitted
 * because they are not published on the site.
 */
export function getClinicSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [medicalClinicNode(), joshNelsonNode(), erinNelsonNode()],
  };
}

/** @deprecated Use getClinicSchema. Kept so existing imports keep compiling. */
export function getMedicalOrganizationSchema() {
  return getClinicSchema();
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
    areaServed: AREA_SERVED,
    founder: { "@id": JOSH_NELSON_ID },
    employee: [{ "@id": JOSH_NELSON_ID }, { "@id": ERIN_NELSON_ID }],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Medical Services",
      itemListElement: SERVICE_NAV.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.label,
          url: `${SITE_URL}${service.href}`,
        },
      })),
    },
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
 * Brock confirmed Dr. Josh Nelson as the medical reviewer. The About page
 * names him Founder. The node keeps the existing @id and the published name
 * with no credential suffix. Person is included so reviewedBy stays valid.
 */
function joshNelsonNode() {
  return {
    "@type": ["Person", "Physician"],
    "@id": JOSH_NELSON_ID,
    name: "Dr. Josh Nelson",
    jobTitle: "Founder",
    url: `${SITE_URL}/about-us/`,
    image: `${SITE_URL}/images/team/josh-nelson.jpg`,
    worksFor: { "@id": MEDICAL_CLINIC_ID },
  };
}

/**
 * About page: Erin Nelson, FNP-C, Nurse Practitioner. No license number or
 * social profile is published, so those fields are omitted.
 */
function erinNelsonNode() {
  return {
    "@type": "Person",
    "@id": ERIN_NELSON_ID,
    name: "Erin Nelson, FNP-C",
    jobTitle: "Nurse Practitioner",
    url: `${SITE_URL}/about-us/`,
    image: `${SITE_URL}/images/team/erin-nelson.png`,
    worksFor: { "@id": MEDICAL_CLINIC_ID },
  };
}

function breadcrumbNode(path: string, name: string, isPost: boolean) {
  const crumbs: { name: string; item: string }[] = [{ name: "Home", item: `${SITE_URL}/` }];
  if (isPost) {
    crumbs.push({ name: "Blog", item: `${SITE_URL}/blog/` });
  } else if (SERVICE_PATHS.has(path)) {
    crumbs.push({ name: "Our Services", item: `${SITE_URL}/services/` });
  }
  crumbs.push({ name, item: `${SITE_URL}${path}` });

  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${path}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

function serviceNode(path: string, name: string, description?: string) {
  const url = `${SITE_URL}${path}`;
  const service: Record<string, unknown> = {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    url,
    provider: { "@id": MEDICAL_CLINIC_ID },
    areaServed: AREA_SERVED,
  };
  if (description) service.description = description;
  return service;
}

/**
 * Native JSON-LD for a single route: MedicalClinic plus WebPage, Service on
 * service pages, BreadcrumbList on inner pages, and BlogPosting on posts.
 * Author and publisher stay the Organization "One Light Medical". Blog posts
 * set reviewedBy to Dr. Josh Nelson.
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
  const crumbName = source?.h1 || entry?.h1 || route?.h1 || name;
  const isHome = publicPath === "/";

  const webpage: Record<string, unknown> = {
    "@type": publicPath === "/services/" ? "CollectionPage" : "WebPage",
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
  if (!isHome) webpage.breadcrumb = { "@id": `${url}#breadcrumb` };

  const graph: Record<string, unknown>[] = [
    publisherNode(),
    medicalClinicNode(),
    joshNelsonNode(),
    erinNelsonNode(),
    websiteNode(),
    webpage,
  ];

  if (image) {
    graph.splice(5, 0, {
      "@type": "ImageObject",
      "@id": absoluteUrl(image),
      url: absoluteUrl(image),
    });
  }

  if (!isHome) {
    graph.push(breadcrumbNode(publicPath, crumbName, isPost));
  }

  if (SERVICE_PATHS.has(publicPath)) {
    graph.push(serviceNode(publicPath, source?.h1 || entry?.h1 || route?.h1 || name, description));
  }

  if (isPost) {
    const article: Record<string, unknown> = {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: source?.h1 || entry?.h1 || route?.h1 || name,
      name,
      url,
      author: { "@id": PUBLISHER_ID },
      publisher: { "@id": PUBLISHER_ID },
      reviewedBy: { "@id": JOSH_NELSON_ID },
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
