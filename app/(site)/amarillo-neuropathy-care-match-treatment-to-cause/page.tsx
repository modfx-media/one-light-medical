import type { Metadata } from "next";

import { BlogPost } from "@/components/blog-post";
import { legacyMetadata } from "@/components/legacy-page";
import { withMarkdownAlternate } from "@/lib/ai-layer/metadata";

const SLUG = "amarillo-neuropathy-care-match-treatment-to-cause";

export function generateMetadata(): Metadata {
  return withMarkdownAlternate(`/${SLUG}`, legacyMetadata(SLUG));
}

export default function Page() {
  return <BlogPost slug={SLUG} />;
}
