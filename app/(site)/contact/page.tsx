import type { Metadata } from "next";

import { CMSRoute } from "@/components/cms/cms-route";
import { ContactPage } from "@/components/contact-page";
import { legacyMetadata } from "@/components/legacy-page";
import { contactContent } from "@/lib/cms/content/contact";
import { getPageContent } from "@/lib/cms/content/get-page-content";
import { cmsMetadata } from "@/lib/cms/metadata";

export const revalidate = 300;

const SLUG = "contact";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/contact", legacyMetadata(SLUG));
}

export default async function Page() {
  const content = await getPageContent("/contact", contactContent);
  return (
    <CMSRoute path="/contact">
      <ContactPage content={content} />
    </CMSRoute>
  );
}
