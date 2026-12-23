/**
 * Local verification for the two P0 SEO fixes:
 * dynamic sitemap membership and Rank Math / byron JSON-LD removal.
 *
 * Usage:
 *   npm run build && npm start -- --port 3100
 *   node scripts/verify-p0-seo.mjs
 *
 * Env:
 *   LOCAL_BASE  default http://localhost:3100
 */

const LOCAL_BASE = process.env.LOCAL_BASE ?? "http://localhost:3100";
const FORBIDDEN = ["byron@modfxmedia.com", "/author/byronmodfxmedia-com/"];
const KEY_ROUTES = [
  "/",
  "/about-us/",
  "/contact/",
  "/services/",
  "/regenerative/",
  "/stem-cell/",
  "/blog/",
  "/chronic-joint-pain/",
  "/body-composition-analysis/",
];
const CMS_ONLY_POSTS = [
  "/body-composition-analysis/",
  "/auto-injury-chiropractic-care-after-crash/",
  "/lifestyle-habits-that-sabotage-holistic-pain-relief/",
  "/regenerative-therapy-patients-expectations/",
  "/shockwave-therapy-for-old-sports-injuries/",
  "/neuropathy-in-amarillo-red-flags/",
  "/patients-get-wrong-about-holistic-pain-relief/",
  "/softwave-therapy-for-chronic-pain/",
  "/shockwave-therapy-what-to-expect/",
];

function fail(message) {
  console.error(`FAIL  ${message}`);
  process.exitCode = 1;
}

function pass(message) {
  console.log(`ok    ${message}`);
}

async function fetchText(path) {
  const response = await fetch(`${LOCAL_BASE}${path}`, {
    headers: { accept: path.endsWith(".xml") ? "application/xml" : "text/html" },
    redirect: "manual",
  });
  return { response, text: await response.text() };
}

function jsonLdBlocks(html) {
  const blocks = [];
  const pattern = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    blocks.push(match[1]);
  }
  return blocks;
}

async function checkSitemap() {
  const { response, text } = await fetchText("/sitemap.xml");
  if (response.status !== 200) {
    fail(`/sitemap.xml returned ${response.status}`);
    return;
  }
  pass("/sitemap.xml returned 200");

  const locs = [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (locs.length === 0) fail("sitemap has no loc entries");
  else pass(`sitemap lists ${locs.length} URLs`);

  const missingSlash = locs.filter((url) => !url.endsWith("/"));
  if (missingSlash.length) fail(`sitemap URLs missing trailing slash: ${missingSlash.join(", ")}`);
  else pass("every sitemap URL has a trailing slash");

  if (new Set(locs).size !== locs.length) fail("sitemap contains duplicate URLs");
  else pass("sitemap URLs are deduplicated");

  if (locs.includes("https://onelightmedical.com/red-light-therapy/")) {
    fail("redirected /red-light-therapy/ is listed in the sitemap");
  } else {
    pass("redirected /red-light-therapy/ is omitted");
  }

  const missingPosts = CMS_ONLY_POSTS.filter(
    (path) => !locs.includes(`https://onelightmedical.com${path}`),
  );
  if (missingPosts.length) fail(`sitemap missing CMS posts: ${missingPosts.join(", ")}`);
  else pass("sitemap includes the published CMS-only posts");

  const lastmods = [...text.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)];
  if (lastmods.length === 0) fail("sitemap has no lastModified dates");
  else pass(`sitemap includes ${lastmods.length} lastModified dates`);
}

async function checkRoute(path) {
  const { response, text } = await fetchText(path);
  if (response.status !== 200) {
    fail(`${path} returned ${response.status}`);
    return;
  }

  for (const needle of FORBIDDEN) {
    if (text.includes(needle)) fail(`${path} HTML contains ${needle}`);
  }

  const blocks = jsonLdBlocks(text);
  if (blocks.length === 0) {
    fail(`${path} has no JSON-LD`);
    return;
  }

  const parsed = [];
  for (const block of blocks) {
    try {
      parsed.push(JSON.parse(block));
    } catch {
      fail(`${path} has unparseable JSON-LD`);
      return;
    }
  }

  const json = JSON.stringify(parsed);
  for (const needle of FORBIDDEN) {
    if (json.includes(needle)) fail(`${path} JSON-LD contains ${needle}`);
  }
  if (json.includes("SearchAction") || json.includes("/?s=")) {
    fail(`${path} still emits the legacy SearchAction`);
  }

  if (path === "/" || path === "/about-us/" || path === "/contact/" || path === "/blog/" || path === "/chronic-joint-pain/") {
    if (!json.includes("MedicalClinic")) fail(`${path} JSON-LD is missing MedicalClinic`);
    if (!json.includes("WebPage")) fail(`${path} JSON-LD is missing WebPage`);
  }
  if (path === "/chronic-joint-pain/") {
    if (!json.includes('"BlogPosting"') && !json.includes('"Article"')) {
      fail(`${path} JSON-LD is missing BlogPosting/Article`);
    }
    if (!json.includes("One Light Medical")) fail(`${path} JSON-LD is missing One Light Medical`);
  }
  if (!json.includes("MedicalClinic") || !json.includes("https://onelightmedical.com/#clinic")) {
    fail(`${path} is missing the sitewide MedicalClinic block`);
  }

  pass(`${path} HTML/JSON-LD is valid and free of legacy author strings`);
}

async function main() {
  console.log(`Verifying P0 SEO fixes at ${LOCAL_BASE}\n`);
  await checkSitemap();
  for (const path of KEY_ROUTES) {
    await checkRoute(path);
  }
  if (process.exitCode) {
    console.log("\nP0 SEO verification failed");
  } else {
    console.log("\nP0 SEO verification passed");
  }
}

await main();
