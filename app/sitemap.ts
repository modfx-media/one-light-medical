import type { MetadataRoute } from "next";

import { queryPublishedSitemapDocs } from "@/lib/cms/query";
import { getRouteMap } from "@/lib/route-map";
import { buildSitemapEntries } from "@/lib/sitemap";

export const revalidate = 3600;

/**
 * Harvested routes from content/route-map.json, merged with published Payload
 * pages and posts. CMS documents can add URLs the static map does not list,
 * skip themselves via noIndex / excludeFromSitemap, and supply lastModified.
 * If the CMS is unavailable, the route map is still emitted.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cmsDocs = await queryPublishedSitemapDocs();
  return buildSitemapEntries(
    getRouteMap(),
    cmsDocs.map((item) => item.doc),
  );
}
