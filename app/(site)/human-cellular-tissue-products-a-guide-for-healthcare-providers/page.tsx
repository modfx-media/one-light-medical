import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { LegacyPage, legacyMetadata } from "@/components/legacy-page";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { legacyDefaults } from "@/lib/cms/content/legacy";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

const SLUG = "human-cellular-tissue-products-a-guide-for-healthcare-providers";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(
    "/human-cellular-tissue-products-a-guide-for-healthcare-providers",
    legacyMetadata(SLUG),
  );
}

export default async function Page() {
  const content = await getPageContent(
    "/human-cellular-tissue-products-a-guide-for-healthcare-providers",
    legacyDefaults(SLUG),
  );
  return (
    <CMSRoute path="/human-cellular-tissue-products-a-guide-for-healthcare-providers">
      <LegacyPage slug={SLUG} content={content} />
    </CMSRoute>
  );
}
