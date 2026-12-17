import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { ServicePage } from "@/components/service-page";
import { SERVICES } from "@/content/services";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/whartons-jelly", buildMetadata("/whartons-jelly/"));
}

export default async function Page() {
  const service = await getPageContent("/whartons-jelly", SERVICES["whartons-jelly"]);
  return (
    <CMSRoute path="/whartons-jelly">
      <ServicePage service={service} />
    </CMSRoute>
  );
}
