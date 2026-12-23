import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { legacyMetadata } from "@/components/legacy-page";
import { ServicePage } from "@/components/service-page";
import { SERVICES } from "@/content/services";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/knee-pain", legacyMetadata("knee-pain"));
}

export default async function Page() {
  const service = await getPageContent("/knee-pain", SERVICES["knee-pain"]);
  return (
    <CMSRoute path="/knee-pain">
      <ServicePage service={service} />
    </CMSRoute>
  );
}
