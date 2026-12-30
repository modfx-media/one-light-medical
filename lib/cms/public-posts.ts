import { queryPathsFor, toPublicPath } from "@/lib/cms/path";
import { visibleToPublic } from "@/lib/cms/published";

/**
 * Read-only copy of published Payload posts from the public site.
 *
 * Used only when this process has no database configured, so local preview and
 * builds can render CMS-only posts and published page SEO (including Meta Image)
 * without opening a connection or writing to production.
 */
const PUBLIC_CMS_ORIGIN = "https://one-light-medical.vercel.app";

/** Skip the network fallback on Vercel so a database-less deploy cannot call itself. */
export function publicPostFallbackEnabled(): boolean {
  return !process.env.VERCEL;
}

export type PublicPostDoc = {
  id?: number | string;
  slug?: string | null;
  path?: string | null;
  title?: string | null;
  h1?: string | null;
  publishedAt?: string | null;
  body?: unknown;
  layout?: unknown[] | null;
  canonicalUrl?: string | null;
  noIndex?: boolean | null;
  noFollow?: boolean | null;
  excludeFromSitemap?: boolean | null;
  sourceUpdatedAt?: string | null;
  updatedAt?: string;
  _status?: string | null;
  meta?: {
    title?: string | null;
    description?: string | null;
    image?: { url?: string | null; alt?: string | null } | number | null;
  } | null;
};

let pending: Promise<PublicPostDoc[]> | null = null;
let pendingAt = 0;
const PUBLIC_FALLBACK_TTL_MS = 900_000;

export function loadPublicPosts(): Promise<PublicPostDoc[]> {
  if (!pending || Date.now() - pendingAt > PUBLIC_FALLBACK_TTL_MS) {
    pendingAt = Date.now();
    pending = fetchPublicPosts().catch((error: unknown) => {
      pending = null;
      console.error("[cms] public post fallback failed", error);
      return [];
    });
  }
  return pending;
}

async function fetchPublicPosts(): Promise<PublicPostDoc[]> {
  const url = `${PUBLIC_CMS_ORIGIN}/api/posts?limit=100&depth=1&sort=-publishedAt&where[_status][equals]=published`;
  const response = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 300, tags: ["cms"] },
  });
  if (!response.ok) return [];
  const data = (await response.json()) as { docs?: PublicPostDoc[] };
  const docs = Array.isArray(data.docs) ? data.docs : [];
  return docs.filter((doc): doc is PublicPostDoc => Boolean(visibleToPublic(doc, false)));
}

function findPublicDocByPath<T extends PublicPostDoc>(docs: T[], path: string): T | null {
  const wanted = new Set(queryPathsFor(path));
  return (
    docs.find((doc) => {
      const raw = doc.path || (doc.slug ? `/${doc.slug}` : "");
      if (!raw) return false;
      return wanted.has(raw) || wanted.has(toPublicPath(raw));
    }) ?? null
  );
}

export async function findPublicPost(path: string): Promise<PublicPostDoc | null> {
  return findPublicDocByPath(await loadPublicPosts(), path);
}

export type PublicPageDoc = PublicPostDoc;

let pendingPages: Promise<PublicPageDoc[]> | null = null;
let pendingPagesAt = 0;

/** Published pages from the public read API, used when this process has no database. */
export function loadPublicPages(): Promise<PublicPageDoc[]> {
  if (!pendingPages || Date.now() - pendingPagesAt > PUBLIC_FALLBACK_TTL_MS) {
    pendingPagesAt = Date.now();
    pendingPages = fetchPublicPages().catch((error: unknown) => {
      pendingPages = null;
      console.error("[cms] public page fallback failed", error);
      return [];
    });
  }
  return pendingPages;
}

export async function findPublicPage(path: string): Promise<PublicPageDoc | null> {
  return findPublicDocByPath(await loadPublicPages(), path);
}

async function fetchPublicPages(): Promise<PublicPageDoc[]> {
  // depth=2 populates meta.image so a database-less process can emit the
  // editor's Page social image, matching the Payload query used in production.
  const url = `${PUBLIC_CMS_ORIGIN}/api/pages?limit=100&depth=2&where[_status][equals]=published`;
  const response = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 300, tags: ["cms"] },
  });
  if (!response.ok) return [];
  const data = (await response.json()) as { docs?: PublicPageDoc[] };
  const docs = Array.isArray(data.docs) ? data.docs : [];
  return docs.filter((doc): doc is PublicPageDoc => Boolean(visibleToPublic(doc, false)));
}
