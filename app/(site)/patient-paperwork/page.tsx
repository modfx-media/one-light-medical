import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { PaperworkPage } from "@/components/paperwork-page";
import { legacyMetadata } from "@/components/legacy-page";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { paperworkContent } from "@/lib/cms/content/paperwork";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

const SLUG = "patient-paperwork";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/patient-paperwork", legacyMetadata(SLUG));
}

export default async function Page() {
  const content = await getPageContent("/patient-paperwork", paperworkContent);
  return (
    <CMSRoute path="/patient-paperwork">
      <PaperworkPage content={content} />
    </CMSRoute>
  );
}
