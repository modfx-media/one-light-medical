import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { getRouteMap } from "./route-map";
import { getPageSchema } from "./schema";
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

test("sitewide review schema in the root layout is unchanged", () => {
  const layout = readFileSync(join(root, "app/(site)/layout.tsx"), "utf8");
  const reviews = readFileSync(join(root, "lib/reviews.ts"), "utf8");
  assert.match(layout, /getDisplayedGoogleReviews/);
  assert.match(layout, /getMedicalOrganizationSchema\(reviews\)/);
  assert.match(reviews, /googleReviews/);
});
