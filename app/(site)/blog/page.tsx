import type { Metadata } from "next";

import { BlogPage } from "@/components/blog-page";
import { CMSRoute } from "@/components/cms/cms-route";
import { legacyMetadata } from "@/components/legacy-page";
import { blogContent } from "@/lib/cms/content/blog";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/blog", legacyMetadata("blog"));
}

export default async function Page() {
  const content = await getPageContent("/blog", blogContent);
  return (
    <CMSRoute path="/blog">
      <BlogPage content={content} />
    </CMSRoute>
  );
}
