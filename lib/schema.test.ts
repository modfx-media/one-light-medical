import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { getRouteMap } from "./route-map";
import { getClinicSchema, getPageSchema } from "./schema";
import { BUSINESS, SITE_URL } from "./site";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const FORBIDDEN = ["byron@modfxmedia.com", "/author/byronmodfxmedia-com/", "SearchAction", "/?s="];

function serialized(path: string): string {
  return JSON.stringify(getPageSchema(path));
}

function graphNodes(path: string): Record<string, unknown>[] {
  const graphs = getPageSchema(path) as { "@graph"?: Record<string, unknown>[] }[];
  return graphs.flatMap((graph) => graph["@graph"] ?? []);
}

test("native page schema uses verified Amarillo NAP and never leaks Rank Math author data", () => {
  for (const path of ["/", "/about-us/", "/contact/", "/knee-pain/", "/blog/", "/chronic-joint-pain/"]) {
    const json = serialized(path);
    for (const needle of FORBIDDEN) {
      assert.equal(json.includes(needle), false, `${path} contains ${needle}`);
    }
    const nodes = graphNodes(path);
    const clinic = nodes.find((node) => node["@type"] === "MedicalClinic");
    assert.ok(clinic, path);
    assert.equal(clinic?.name, BUSINESS.name);
    assert.equal((clinic?.address as { streetAddress?: string } | undefined)?.streetAddress, BUSINESS.streetAddress);
    assert.equal((clinic?.address as { addressLocality?: string } | undefined)?.addressLocality, "Amarillo");
    assert.equal(clinic?.telephone, "+1-806-334-3117");
    assert.equal(String(clinic?.logo).includes(BUSINESS.logo), true);
    assert.equal(
      nodes.some((node) => node["@type"] === "WebPage" || node["@type"] === "CollectionPage"),
      true,
      path,
    );
  }
});

const REVIEWER_ID = `${SITE_URL}/#josh-nelson`;

function assertPostReviewer(nodes: Record<string, unknown>[], path: string) {
  const article = nodes.find((node) => node["@type"] === "BlogPosting");
  const reviewer = nodes.find((node) => node["@id"] === REVIEWER_ID);
  assert.ok(article, path);
  assert.deepEqual(article?.reviewedBy, { "@id": REVIEWER_ID }, path);
  assert.deepEqual(reviewer?.["@type"], ["Person", "Physician"], path);
  assert.equal(reviewer?.name, "Dr. Josh Nelson", path);
  assert.equal(reviewer?.url, `${SITE_URL}/about-us/`, path);
  assert.deepEqual(reviewer?.worksFor, { "@id": `${SITE_URL}/#clinic` }, path);
  assert.equal(String(reviewer?.name).includes("DC"), false, path);
  assert.equal("honorificSuffix" in (reviewer ?? {}), false, path);
}

test("blog posts use One Light Medical as BlogPosting author and publisher", () => {
  const nodes = graphNodes("/chronic-joint-pain/");
  const article = nodes.find((node) => node["@type"] === "BlogPosting");
  const publisher = nodes.find((node) => node["@id"] === `${SITE_URL}/#publisher`);
  assert.ok(article);
  assert.equal(publisher?.["@type"], "Organization");
  assert.equal(publisher?.name, "One Light Medical");
  assert.deepEqual(article?.author, { "@id": `${SITE_URL}/#publisher` });
  assert.deepEqual(article?.publisher, { "@id": `${SITE_URL}/#publisher` });
  assertPostReviewer(nodes, "/chronic-joint-pain/");
  assert.ok(article?.datePublished);
  assert.ok(article?.dateModified);
  assert.ok(article?.image);
});

test("CMS-only posts emit BlogPosting with dates and image even without a route-map entry", () => {
  const graphs = getPageSchema("/body-composition-analysis/", {
    collection: "posts",
    title: "How Body Composition Testing Supports Health Goals",
    h1: "Understanding Body Composition Analysis in Amarillo Clinics",
    description: "Learn how body composition analysis in Amarillo helps track muscle, fat, and progress.",
    imageUrl: "https://onelightmedical.com/api/media/file/scott-webb-5IsdIqwwNP4-unsplash.jpg/",
    imageAlt: "Body Composition",
    datePublished: "2026-12-21T12:00:00.000Z",
    dateModified: "2026-12-07T06:08:23.747Z",
  }) as { "@graph"?: Record<string, unknown>[] }[];
  const nodes = graphs.flatMap((graph) => graph["@graph"] ?? []);
  const article = nodes.find((node) => node["@type"] === "BlogPosting");
  assert.ok(article);
  assert.equal(article?.headline, "Understanding Body Composition Analysis in Amarillo Clinics");
  assert.deepEqual(article?.author, { "@id": `${SITE_URL}/#publisher` });
  assert.equal(article?.datePublished, "2026-12-21T12:00:00.000Z");
  assert.equal(article?.dateModified, "2026-12-21T12:00:00.000Z");
  assertPostReviewer(nodes, "/body-composition-analysis/");
  const image = article?.image as { "@id"?: string } | undefined;
  assert.equal(
    image?.["@id"],
    "https://onelightmedical.com/api/media/file/scott-webb-5IsdIqwwNP4-unsplash.jpg",
  );
  const json = JSON.stringify(graphs);
  assert.equal(json.includes("aggregateRating"), false);
  assert.equal(json.includes("byron"), false);
});

test("non-post pages do not emit reviewedBy", () => {
  for (const path of ["/", "/about-us/", "/contact/", "/blog/", "/knee-pain/"]) {
    const json = serialized(path);
    assert.equal(json.includes("reviewedBy"), false, path);
  }
});

test("every harvested blog post names Dr. Josh Nelson as reviewedBy", () => {
  for (const entry of getRouteMap()) {
    if (entry.type !== "post") continue;
    assertPostReviewer(graphNodes(entry.path), entry.path);
  }
});

test("CMS-rendered posts emit JSON-LD from the generic article route", () => {
  const source = readFileSync(join(root, "components/cms/cms-route.tsx"), "utf8");
  assert.match(source, /getPageSchema\(path, schemaSourceFromRouted\(routed\)\)/);
  assert.match(source, /<JsonLd graphs=\{graphs\} \/>/);
});

test("every harvested route that still asks for page schema stays free of byron", () => {
  for (const entry of getRouteMap()) {
    const json = serialized(entry.path);
    if (!json || json === "[]") continue;
    for (const needle of FORBIDDEN) {
      assert.equal(json.includes(needle), false, `${entry.path} contains ${needle}`);
    }
  }
});

function assertNoClinicReviewMarkup(json: string, label: string) {
  assert.equal(json.includes("aggregateRating"), false, `${label} contains aggregateRating`);
  assert.equal(json.includes("reviewRating"), false, `${label} contains reviewRating`);
  assert.equal(json.includes('"@type":"Review"'), false, `${label} contains Review`);
  assert.equal(json.includes('"review"'), false, `${label} contains review`);
}

test("sitewide MedicalClinic schema keeps NAP, hours, clinicians, and omits review markup", () => {
  const schema = getClinicSchema();
  const json = JSON.stringify(schema);
  assertNoClinicReviewMarkup(json, "MedicalClinic");
  const graph = (schema as { "@graph": Record<string, unknown>[] })["@graph"];
  const clinic = graph.find((node) => node["@type"] === "MedicalClinic");
  assert.ok(clinic);
  assert.equal(clinic?.["@id"], `${SITE_URL}/#clinic`);
  assert.equal(clinic?.name, BUSINESS.name);
  assert.equal(clinic?.telephone, "+1-806-334-3117");
  assert.equal(
    (clinic?.address as { streetAddress?: string } | undefined)?.streetAddress,
    BUSINESS.streetAddress,
  );
  assert.ok(clinic?.openingHoursSpecification);
  assert.equal("geo" in (clinic ?? {}), false);
  assert.ok(clinic?.hasOfferCatalog);
  const josh = graph.find((node) => node["@id"] === REVIEWER_ID);
  const erin = graph.find((node) => node["@id"] === `${SITE_URL}/#erin-nelson`);
  assert.deepEqual(josh?.["@type"], ["Person", "Physician"]);
  assert.equal(josh?.name, "Dr. Josh Nelson");
  assert.equal(erin?.["@type"], "Person");
  assert.equal(erin?.name, "Erin Nelson, FNP-C");
  assert.equal(erin?.jobTitle, "Nurse Practitioner");
  assert.equal(json.includes("MedicalOrganization"), false);
});

test("inner pages emit BreadcrumbList and home does not", () => {
  assert.equal(serialized("/").includes("BreadcrumbList"), false);
  for (const path of ["/about-us/", "/contact/", "/stem-cell/", "/blog/", "/chronic-joint-pain/"]) {
    const crumbs = graphNodes(path).find((node) => node["@type"] === "BreadcrumbList");
    assert.ok(crumbs, path);
  }
});

test("service pages emit Service with provider pointing at the clinic @id", () => {
  for (const path of ["/stem-cell/", "/knee-pain/", "/regenerative/", "/weight-loss/", "/red-light-therapy/"]) {
    const service = graphNodes(path).find((node) => node["@type"] === "Service" && node["@id"]);
    assert.ok(service, path);
    assert.deepEqual(service?.provider, { "@id": `${SITE_URL}/#clinic` }, path);
  }
  assert.equal(
    graphNodes("/about-us/").some((node) => node["@type"] === "Service" && node["@id"]),
    false,
  );
});

test("native page schema never emits review or aggregateRating about the clinic", () => {
  for (const path of ["/", "/about-us/", "/contact/", "/stem-cell/", "/knee-pain/", "/blog/", "/chronic-joint-pain/"]) {
    assertNoClinicReviewMarkup(serialized(path), path);
  }
  for (const entry of getRouteMap()) {
    assertNoClinicReviewMarkup(serialized(entry.path), entry.path);
  }
});

test("root layout no longer injects Google reviews into JSON-LD", () => {
  const layout = readFileSync(join(root, "app/(site)/layout.tsx"), "utf8");
  const reviews = readFileSync(join(root, "lib/reviews.ts"), "utf8");
  const home = readFileSync(join(root, "components/home-page.tsx"), "utf8");
  const visibleReviews = readFileSync(join(root, "components/google-reviews-section.tsx"), "utf8");
  assert.doesNotMatch(layout, /getDisplayedGoogleReviews/);
  assert.match(layout, /getClinicSchema\(\)/);
  assert.match(reviews, /googleReviews/);
  assert.match(home, /GoogleReviewsSection/);
  assert.match(visibleReviews, /What They/);
});
