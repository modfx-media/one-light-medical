import type { MetadataRoute } from "next";

import { queryPublishedSitemapDocs } from "@/lib/cms/query";
import { isProductionBuild } from "@/lib/cms/safe";
import { getRouteMap } from "@/lib/route-map";
import { buildSitemapEntries } from "@/lib/sitemap";

export const revalidate = 3600;

/**
 * Harvested routes from content/route-map.json, merged with published Payload
 * pages and posts. CMS documents can add URLs the static map does not list,
 * skip themselves via noIndex / excludeFromSitemap, and supply lastModified.
 *
 * A failed CMS read throws at runtime so the previous sitemap stays cached.
 * During `next build`, an unreachable database falls back to the route map so
 * the build can finish.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const cmsDocs = await queryPublishedSitemapDocs();
    return buildSitemapEntries(
      getRouteMap(),
      cmsDocs.map((item) => item.doc),
    );
  } catch (error) {
    if (!isProductionBuild()) throw error;
    return buildSitemapEntries(getRouteMap(), []);
  }
}
