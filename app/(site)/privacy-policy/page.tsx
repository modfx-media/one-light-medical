import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { PrivacyBody } from "@/components/legal-bodies";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { privacyContent } from "@/lib/cms/content/legal";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/privacy-policy", buildMetadata("/privacy-policy/"));
}

export default async function Page() {
  const content = await getPageContent("/privacy-policy", privacyContent);
  return (
    <CMSRoute path="/privacy-policy">
      <PrivacyBody content={content} />
    </CMSRoute>
  );
}
