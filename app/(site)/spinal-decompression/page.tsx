import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { legacyMetadata } from "@/components/legacy-page";
import { ServicePage } from "@/components/service-page";
import { SERVICES } from "@/content/services";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/spinal-decompression", legacyMetadata("spinal-decompression"));
}

export default async function Page() {
  const service = await getPageContent("/spinal-decompression", SERVICES["spinal-decompression"]);
  return (
    <CMSRoute path="/spinal-decompression">
      <ServicePage service={service} />
    </CMSRoute>
  );
}
