import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { HomePage } from "@/components/home-page";
import { legacyMetadata } from "@/components/legacy-page";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { homeContent } from "@/lib/cms/content/home";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

const SLUG = "home";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/", legacyMetadata(SLUG));
}

export default async function Page() {
  const content = await getPageContent("/", homeContent);
  return (
    <CMSRoute path="/">
      <HomePage content={content} />
    </CMSRoute>
  );
}
