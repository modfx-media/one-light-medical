import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { ServicesPage } from "@/components/services-page";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { servicesHubContent } from "@/lib/cms/content/services-hub";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/services", buildMetadata("/services/"));
}

export default async function Page() {
  const content = await getPageContent("/services", servicesHubContent);
  return (
    <CMSRoute path="/services">
      <ServicesPage content={content} />
    </CMSRoute>
  );
}
