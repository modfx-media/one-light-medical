/**
 * Guard for the Markdown twin / llms layer.
 *
 * Usage:
 *   npm run build && npm start -- --port 3100
 *   npm run verify:ai-layer
 *
 * Env:
 *   LOCAL_BASE   local origin to test (default http://localhost:3100)
 *
 * Exits non-zero when a sitemap URL has no twin, a twin is missing from
 * /llms.txt, sitemap.xml lists a .md or llms URL, or required headers fail.
 */

const LOCAL_BASE = process.env.LOCAL_BASE ?? "http://localhost:3100";
const SITE = "https://onelightmedical.com";

const failures = [];

function fail(message) {
  failures.push(message);
  console.log(`FAIL  ${message}`);
}

function ok(message) {
  console.log(`ok    ${message}`);
}

async function request(path, { method = "GET", redirect = "manual" } = {}) {
  const url = `${LOCAL_BASE}${path}`;
  const response = await fetch(url, {
    method,
    redirect,
    headers: { "user-agent": "one-light-medical-ai-layer-check" },
    signal: AbortSignal.timeout(60_000),
  });
  return response;
}

function sitemapPaths(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

function twinPathFor(htmlUrl) {
  const path = htmlUrl.slice(SITE.length) || "/";
  if (path === "/") return "/index.md";
  return `${path.replace(/\/$/, "")}.md`;
}

function canonicalFor(htmlUrl) {
  return htmlUrl.endsWith("/") ? htmlUrl : `${htmlUrl}/`;
}

async function checkTwin(htmlUrl) {
  const twin = twinPathFor(htmlUrl);
  const response = await request(twin, { method: "HEAD" });
  const type = response.headers.get("content-type") ?? "";
  const robots = response.headers.get("x-robots-tag") ?? "";
  const link = response.headers.get("link") ?? "";
  const expectedCanonical = `<${canonicalFor(htmlUrl)}>; rel="canonical"`;

  if (response.status !== 200) {
    fail(`${twin} status ${response.status}, expected 200`);
    return;
  }
  if (!/^text\/markdown;\s*charset=utf-8$/i.test(type)) {
    fail(`${twin} Content-Type ${type}`);
  }
  if (!/\bnoindex\b/i.test(robots)) {
    fail(`${twin} missing X-Robots-Tag: noindex`);
  }
  if (link !== expectedCanonical) {
    fail(`${twin} Link ${link || "(missing)"}, expected ${expectedCanonical}`);
  }
}

async function expectNotFound(path) {
  const response = await request(path, { method: "HEAD" });
  const robots = response.headers.get("x-robots-tag") ?? "";
  if (response.status === 200) {
    fail(`${path} returned 200, expected 404`);
    return;
  }
  if (response.status !== 404 && response.status !== 400) {
    fail(`${path} status ${response.status}, expected 404 or 400`);
    return;
  }
  if (response.status === 404 && !/\bnoindex\b/i.test(robots)) {
    fail(`${path} 404 missing X-Robots-Tag: noindex`);
    return;
  }
  ok(`${path} -> ${response.status}`);
}

async function main() {
  const sitemapResponse = await request("/sitemap.xml");
  if (!sitemapResponse.ok) {
    fail(`sitemap.xml HTTP ${sitemapResponse.status}`);
  }
  const xml = await sitemapResponse.text();
  const urls = sitemapPaths(xml);
  if (urls.length === 0) fail("sitemap.xml listed no URLs");
  if (xml.includes(".md") || /llms/i.test(xml)) {
    fail("sitemap.xml contains a .md or llms URL");
  } else {
    ok(`sitemap.xml lists ${urls.length} HTML URLs and no twins`);
  }

  const llmsResponse = await request("/llms.txt");
  const llmsType = llmsResponse.headers.get("content-type") ?? "";
  if (llmsResponse.status !== 200) fail(`/llms.txt status ${llmsResponse.status}`);
  if (!/^text\/plain;\s*charset=utf-8$/i.test(llmsType)) {
    fail(`/llms.txt Content-Type ${llmsType}`);
  }
  const llms = await llmsResponse.text();
  if (/fact block/i.test(llms) || /^## Facts/m.test(llms)) {
    fail("/llms.txt includes a fact block");
  } else {
    ok("/llms.txt has no fact block");
  }

  const fullResponse = await request("/llms-full.txt", { method: "HEAD" });
  const fullType = fullResponse.headers.get("content-type") ?? "";
  if (fullResponse.status !== 200) fail(`/llms-full.txt status ${fullResponse.status}`);
  if (!/^text\/markdown;\s*charset=utf-8$/i.test(fullType)) {
    fail(`/llms-full.txt Content-Type ${fullType}`);
  } else {
    ok("/llms.txt and /llms-full.txt headers");
  }

  for (const htmlUrl of urls) {
    await checkTwin(htmlUrl);
    const twinAbs = `${SITE}${twinPathFor(htmlUrl)}`;
    if (!llms.includes(twinAbs)) fail(`/llms.txt missing ${twinAbs}`);
  }
  if (failures.filter((item) => item.includes(".md")).length === 0) {
    ok(`all ${urls.length} sitemap URLs have twins listed in /llms.txt`);
  }

  await expectNotFound("/nope.md");
  await expectNotFound("/about-us/.md");
  await expectNotFound("/about-us.md/");
  await expectNotFound("/index.md/");
  await expectNotFound("/.md");
  await expectNotFound("/INDEX.md");
  await expectNotFound("/about-us.MD");
  await expectNotFound("/llms.txt/");
  await expectNotFound("/llms-full.txt/");

  const traversal = await fetch(`${LOCAL_BASE}/%2e%2e/x.md`, {
    method: "HEAD",
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  }).catch((error) => ({ status: 0, error }));
  if (traversal.status === 200) fail("path traversal returned 200");
  else ok(`path traversal -> ${traversal.status || "rejected"}`);

  const robots = await (await request("/robots.txt")).text();
  const agents = [
    "*",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "anthropic-ai",
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
  ];
  const groups = robots.split(/User-agent:\s*/i).slice(1);
  for (const agent of agents) {
    const group = groups.find((block) => block.split(/\r?\n/, 1)[0].trim() === agent);
    if (!group) {
      fail(`robots.txt missing ${agent}`);
      continue;
    }
    if (!/Disallow:\s*\/admin\//i.test(group)) {
      fail(`robots.txt ${agent} does not Disallow: /admin/`);
    }
  }
  if (/Disallow:\s*\/api\//i.test(robots)) {
    fail("robots.txt disallows /api/, which would block /api/media/file/ images");
  }
  if (/Disallow:\s*\/.*\.md/i.test(robots) || /Disallow:\s*\/llms/i.test(robots)) {
    fail("robots.txt disallows twins or llms files");
  }
  if (!robots.includes("Sitemap: https://onelightmedical.com/sitemap.xml")) {
    fail("robots.txt missing sitemap line");
  } else {
    ok("robots.txt allows the listed AI crawlers and disallows /admin/");
  }

  const paperwork = await (await request("/patient-paperwork.md")).text();
  if (
    /RE5TQcFb6e0bkrE1f7W3/i.test(paperwork) ||
    /<iframe/i.test(paperwork) ||
    /leadconnectorhq\.com\/widget\/form/i.test(paperwork)
  ) {
    fail("/patient-paperwork.md contains form contents");
  } else if (!/Payments We Accept/i.test(paperwork)) {
    fail("/patient-paperwork.md is missing visible payment copy");
  } else {
    ok("/patient-paperwork.md keeps visible copy and omits the form");
  }

  if (failures.length > 0) {
    console.log(`\n${failures.length} check(s) failed`);
    process.exitCode = 1;
    return;
  }
  console.log(`\nall AI-layer checks passed (${urls.length} twins)`);
}

await main();
