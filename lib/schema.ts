import { getRouteByPath } from "@/lib/content";
import { toPublicPath } from "@/lib/cms/path";
import {
  isFiveStarReview,
  type GoogleReview,
  type GoogleReviewsMeta,
} from "@/lib/reviews";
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
 * catalog are present sitewide.
 */
export function getMedicalOrganizationSchema({
  reviews,
  meta,
}: {
  reviews: GoogleReview[];
  meta: GoogleReviewsMeta;
}) {
  const visibleReviews = reviews.filter(isFiveStarReview);
  const hasAggregateRating = meta.rating > 0 && meta.reviewCount > 0;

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
      ...(hasAggregateRating
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: meta.rating,
              reviewCount: meta.reviewCount,
              bestRating: "5",
            },
          }
        : {}),
      ...(visibleReviews.length > 0
        ? {
            review: visibleReviews.map((review) => ({
              "@type": "Review",
              author: { "@type": "Person", name: review.name },
              reviewRating: {
                "@type": "Rating",
                ratingValue: "5",
                bestRating: "5",
              },
              reviewBody: review.quote,
            })),
          }
        : {}),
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
 * Native JSON-LD for a single route: MedicalClinic plus WebPage, and Article
 * on blog posts. Author and publisher default to One Light Medical.
 */
export function getPageSchema(path: string): unknown[] {
  const publicPath = toPublicPath(path);
  const entry = getEntryByPath(publicPath);
  const route = getRouteByPath(publicPath);
  if (!entry && !route) return [];

  const url = `${SITE_URL}${publicPath}`;
  const name = entry?.title || route?.meta.title || route?.h1 || BUSINESS.name;
  const description = entry?.metaDescription || route?.meta.description || undefined;
  const image = entry?.ogImage || route?.meta.openGraph?.image || undefined;
  const datePublished = entry?.publishedTime || route?.dates.datePublished || undefined;
  const dateModified =
    entry?.modifiedTime || route?.dates.dateModified || datePublished || undefined;
  const isPost = entry?.type === "post" || route?.type === "post";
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
    const article: Record<string, unknown> = {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: entry?.h1 || route?.h1 || name,
      name,
      url,
      author: { "@id": PUBLISHER_ID },
      publisher: { "@id": PUBLISHER_ID },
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
