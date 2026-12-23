import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { getRouteMap } from "./route-map";
import { getMedicalOrganizationSchema, getPageSchema } from "./schema";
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
    assert.equal(nodes.some((node) => node["@type"] === "WebPage"), true, path);
  }
});

test("blog posts use One Light Medical as Article author and publisher", () => {
  const nodes = graphNodes("/chronic-joint-pain/");
  const article = nodes.find((node) => node["@type"] === "Article");
  const publisher = nodes.find((node) => node["@id"] === `${SITE_URL}/#publisher`);
  assert.ok(article);
  assert.equal(publisher?.["@type"], "Organization");
  assert.equal(publisher?.name, "One Light Medical");
  assert.deepEqual(article?.author, { "@id": `${SITE_URL}/#publisher` });
  assert.deepEqual(article?.publisher, { "@id": `${SITE_URL}/#publisher` });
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

test("sitewide MedicalOrganization schema keeps NAP and omits clinic review markup", () => {
  const schema = getMedicalOrganizationSchema();
  const json = JSON.stringify(schema);
  assertNoClinicReviewMarkup(json, "MedicalOrganization");
  const graph = (schema as { "@graph": Record<string, unknown>[] })["@graph"];
  const org = graph.find((node) => node["@type"] === "MedicalOrganization");
  assert.ok(org);
  assert.equal(org?.name, BUSINESS.name);
  assert.equal(org?.telephone, "+1-806-334-3117");
  assert.equal(
    (org?.address as { streetAddress?: string } | undefined)?.streetAddress,
    BUSINESS.streetAddress,
  );
  assert.ok(org?.hasOfferCatalog);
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
  assert.match(layout, /getMedicalOrganizationSchema\(\)/);
  assert.match(reviews, /googleReviews/);
  assert.match(home, /GoogleReviewsSection/);
  assert.match(visibleReviews, /What They/);
});
