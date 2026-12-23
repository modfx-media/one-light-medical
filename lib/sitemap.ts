import { toPublicPath } from "@/lib/cms/path";
import type { RouteMapEntry } from "@/lib/route-map";
import { SITE_URL } from "@/lib/site";

/** Paths that permanently redirect and must not appear as sitemap locs. */
const EXCLUDED_PATHS = new Set(["/red-light-therapy/"]);

export type SitemapCmsDoc = {
  path?: string | null;
  noIndex?: boolean | null;
  excludeFromSitemap?: boolean | null;
  sourceUpdatedAt?: string | null;
  updatedAt?: string | null;
  publishedAt?: string | null;
};

export type SitemapEntry = {
  url: string;
  lastModified?: Date;
};

function parseDate(value?: string | null): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function cmsLastModified(doc: SitemapCmsDoc): Date | undefined {
  return parseDate(doc.sourceUpdatedAt) || parseDate(doc.updatedAt) || parseDate(doc.publishedAt);
}

function routeLastModified(entry: RouteMapEntry): Date | undefined {
  return parseDate(entry.modifiedTime) || parseDate(entry.publishedTime);
}

function sitemapUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

function isHiddenFromSitemap(doc: SitemapCmsDoc | undefined): boolean {
  return Boolean(doc?.noIndex || doc?.excludeFromSitemap);
}

/**
 * Union of harvested route-map URLs and published CMS pages/posts.
 * CMS docs can add paths the static map never listed, refresh lastModified,
 * or drop a URL via noIndex / excludeFromSitemap. When CMS docs are missing
 * (local/static builds with no database), the route map is the fallback.
 */
export function buildSitemapEntries(
  routeMap: RouteMapEntry[],
  cmsDocs: SitemapCmsDoc[],
): SitemapEntry[] {
  const cmsByPath = new Map<string, SitemapCmsDoc>();
  for (const doc of cmsDocs) {
    if (!doc.path) continue;
    const path = toPublicPath(doc.path);
    const existing = cmsByPath.get(path);
    if (!existing) {
      cmsByPath.set(path, doc);
      continue;
    }
    const existingDate = cmsLastModified(existing);
    const nextDate = cmsLastModified(doc);
    const newer = nextDate && (!existingDate || nextDate >= existingDate) ? doc : existing;
    cmsByPath.set(path, {
      ...newer,
      path,
      noIndex: Boolean(existing.noIndex || doc.noIndex),
      excludeFromSitemap: Boolean(existing.excludeFromSitemap || doc.excludeFromSitemap),
    });
  }

  const entries = new Map<string, SitemapEntry>();

  const add = (path: string, lastModified?: Date) => {
    if (!path.startsWith("/")) return;
    if (EXCLUDED_PATHS.has(path)) return;
    const url = sitemapUrl(path);
    const existing = entries.get(url);
    if (!existing) {
      entries.set(url, lastModified ? { url, lastModified } : { url });
      return;
    }
    if (lastModified && (!existing.lastModified || lastModified > existing.lastModified)) {
      existing.lastModified = lastModified;
    }
  };

  for (const entry of routeMap) {
    const path = toPublicPath(entry.path);
    const cms = cmsByPath.get(path);
    if (isHiddenFromSitemap(cms)) continue;
    add(path, (cms && cmsLastModified(cms)) || routeLastModified(entry));
  }

  for (const [path, doc] of cmsByPath) {
    if (isHiddenFromSitemap(doc)) continue;
    add(path, cmsLastModified(doc));
  }

  return [...entries.values()];
}
