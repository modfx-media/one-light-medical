import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { legacyMetadata } from "@/components/legacy-page";
import { ServicePage } from "@/components/service-page";
import { SERVICES } from "@/content/services";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/red-light-therapy", legacyMetadata("red-light-therapy"));
}

export default function Page() {
  return (
    <CMSRoute path="/red-light-therapy">
      <ServicePage service={SERVICES["red-light-therapy"]} />
    </CMSRoute>
  );
}
