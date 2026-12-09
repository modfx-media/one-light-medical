import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { TermsBody } from "@/components/legal-bodies";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { termsContent } from "@/lib/cms/content/legal";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/terms-and-conditions", buildMetadata("/terms-and-conditions/"));
}

export default async function Page() {
  const content = await getPageContent("/terms-and-conditions", termsContent);
  return (
    <CMSRoute path="/terms-and-conditions">
      <TermsBody content={content} />
    </CMSRoute>
  );
}
