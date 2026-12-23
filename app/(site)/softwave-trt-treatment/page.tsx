import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { legacyMetadata } from "@/components/legacy-page";
import { ServicePage } from "@/components/service-page";
import { SERVICES } from "@/content/services";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/softwave-trt-treatment", legacyMetadata("softwave-trt-treatment"));
}

export default async function Page() {
  const service = await getPageContent("/softwave-trt-treatment", SERVICES["softwave-trt-treatment"]);
  return (
    <CMSRoute path="/softwave-trt-treatment">
      <ServicePage service={service} />
    </CMSRoute>
  );
}
