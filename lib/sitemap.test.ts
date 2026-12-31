import assert from "node:assert/strict";
import test from "node:test";

import { getRouteMap } from "./route-map";
import { buildSitemapEntries } from "./sitemap";
import { SITE_URL } from "./site";

const routeMap = getRouteMap();

test("fallback sitemap lists every harvested route with a trailing slash", () => {
  const entries = buildSitemapEntries(routeMap, []);
  assert.equal(entries.length, routeMap.length);
  for (const entry of entries) {
    assert.equal(entry.url.startsWith(`${SITE_URL}/`), true, entry.url);
    assert.equal(entry.url.endsWith("/"), true, entry.url);
  }
  const urls = entries.map((entry) => entry.url);
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(urls.includes(`${SITE_URL}/body-composition-analysis/`), false);
});

test("published CMS posts missing from the route map are merged in", () => {
  const entries = buildSitemapEntries(routeMap, [
    {
      path: "/body-composition-analysis",
      updatedAt: "2026-12-07T06:08:23.747Z",
      publishedAt: "2026-12-21T12:00:00.000Z",
    },
    {
      path: "/shockwave-therapy-what-to-expect/",
      updatedAt: "2026-12-22T04:45:29.311Z",
    },
  ]);
  const urls = entries.map((entry) => entry.url);
  assert.equal(urls.includes(`${SITE_URL}/body-composition-analysis/`), true);
  assert.equal(urls.includes(`${SITE_URL}/shockwave-therapy-what-to-expect/`), true);
  const added = entries.find((entry) => entry.url === `${SITE_URL}/body-composition-analysis/`);
  assert.equal(added?.lastModified?.toISOString(), "2026-12-07T06:08:23.747Z");
});

test("noIndex and excludeFromSitemap drop both CMS-only and harvested URLs", () => {
  const harvested = routeMap.find((entry) => entry.path === "/about-us/");
  assert.ok(harvested);
  const entries = buildSitemapEntries(routeMap, [
    { path: "/about-us", noIndex: true },
    { path: "/contact/", excludeFromSitemap: true },
    { path: "/hidden-cms-post", noIndex: true },
    { path: "/excluded-cms-post", excludeFromSitemap: true },
    { path: "/body-composition-analysis" },
  ]);
  const urls = new Set(entries.map((entry) => entry.url));
  assert.equal(urls.has(`${SITE_URL}/about-us/`), false);
  assert.equal(urls.has(`${SITE_URL}/contact/`), false);
  assert.equal(urls.has(`${SITE_URL}/hidden-cms-post/`), false);
  assert.equal(urls.has(`${SITE_URL}/excluded-cms-post/`), false);
  assert.equal(urls.has(`${SITE_URL}/body-composition-analysis/`), true);
});

test("canonical URLs are deduplicated across slash variants", () => {
  const entries = buildSitemapEntries(routeMap, [
    { path: "/about-us", updatedAt: "2026-12-22T04:50:54.991Z" },
    { path: "/about-us/", updatedAt: "2026-12-22T05:00:00.000Z" },
    { path: "about-us" },
  ]);
  const about = entries.filter((entry) => entry.url === `${SITE_URL}/about-us/`);
  assert.equal(about.length, 1);
  assert.equal(about[0]?.lastModified?.toISOString(), "2026-12-22T05:00:00.000Z");
});

test("sitemap lists HTML URLs only, never markdown twins or llms files", () => {
  const entries = buildSitemapEntries(routeMap, [{ path: "/body-composition-analysis" }]);
  for (const entry of entries) {
    assert.equal(entry.url.includes(".md"), false, entry.url);
    assert.equal(entry.url.includes("llms"), false, entry.url);
  }
});

test("restored red light therapy path is listed in the sitemap", () => {
  const entries = buildSitemapEntries(routeMap, [{ path: "/red-light-therapy" }]);
  assert.equal(
    entries.some((entry) => entry.url === `${SITE_URL}/red-light-therapy/`),
    true,
  );
});

test("harvested lastModified is kept when the CMS does not supply a date", () => {
  const home = routeMap.find((entry) => entry.path === "/");
  assert.ok(home);
  const entries = buildSitemapEntries(routeMap, []);
  const loc = entries.find((entry) => entry.url === `${SITE_URL}/`);
  const expected = home.modifiedTime || home.publishedTime;
  if (expected) {
    assert.equal(loc?.lastModified?.toISOString(), new Date(expected).toISOString());
  }
});
