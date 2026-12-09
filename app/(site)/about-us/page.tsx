import type { Metadata } from "next";

import { AboutPage } from "@/components/about-page";
import { CMSRoute } from "@/components/cms/cms-route";
import { legacyMetadata } from "@/components/legacy-page";
import { aboutContent } from "@/lib/cms/content/about";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

const SLUG = "about-us";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/about-us", legacyMetadata(SLUG));
}

export default async function Page() {
  const content = await getPageContent("/about-us", aboutContent);
  return (
    <CMSRoute path="/about-us">
      <AboutPage content={content} />
    </CMSRoute>
  );
}
