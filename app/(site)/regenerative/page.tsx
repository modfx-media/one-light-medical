import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { RegenerativePage } from "@/components/regenerative-page";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { regenerativeContent } from "@/lib/cms/content/regenerative";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/regenerative", buildMetadata("/regenerative/"));
}

export default async function Page() {
  const content = await getPageContent("/regenerative", regenerativeContent);
  return (
    <CMSRoute path="/regenerative">
      <RegenerativePage content={content} />
    </CMSRoute>
  );
}
