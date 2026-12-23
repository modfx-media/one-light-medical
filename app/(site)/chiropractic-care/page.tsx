import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { LegacyPage, legacyMetadata } from "@/components/legacy-page";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { legacyDefaults } from "@/lib/cms/content/legacy";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

const SLUG = "chiropractic-care";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/chiropractic-care", legacyMetadata(SLUG));
}

export default async function Page() {
  const content = await getPageContent("/chiropractic-care", legacyDefaults(SLUG));
  return (
    <CMSRoute path="/chiropractic-care">
      <LegacyPage slug={SLUG} content={content} />
    </CMSRoute>
  );
}
