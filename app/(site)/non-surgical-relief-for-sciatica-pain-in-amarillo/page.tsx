import type { Metadata } from "next";

import { BlogPost } from "@/components/blog-post";
import { legacyMetadata } from "@/components/legacy-page";
import { withMarkdownAlternate } from "@/lib/ai-layer/metadata";

const SLUG = "non-surgical-relief-for-sciatica-pain-in-amarillo";

export function generateMetadata(): Metadata {
  return withMarkdownAlternate(`/${SLUG}`, legacyMetadata(SLUG));
}

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
