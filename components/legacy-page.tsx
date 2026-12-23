import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { MarkdownBody } from "@/components/markdown-body";
import { loadPage, type MarkdownNode } from "@/lib/markdown";
import { buildMetadata } from "@/lib/metadata";
import { pathForSlug } from "@/lib/route-map";
import { getPageSchema } from "@/lib/schema";

/** Head tags for a legacy route, resolved from content/route-map.json by path. */
export function legacyMetadata(slug: string): Metadata {
  return buildMetadata(pathForSlug(slug));
}

function formatDate(value?: string) {
  if (!value) return null;
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function LegacyPage({
  slug,
  children,
  content,
}: {
  slug: string;
  children?: React.ReactNode;
  content?: { h1: string; nodes: MarkdownNode[] };
}) {
  const document = loadPage(slug);
  if (!document) notFound();

  const { frontmatter } = document;
  const h1 = content?.h1?.trim() ? content.h1 : frontmatter.h1;
  const nodes = content?.nodes?.length ? content.nodes : document.nodes;
  const published = formatDate(frontmatter.publishedTime);
  const modified = formatDate(frontmatter.modifiedTime);

  return (
    <>
      <JsonLd graphs={getPageSchema(pathForSlug(slug))} />
      <article>
        <h1>{h1}</h1>

        {frontmatter.type === "post" && published ? (
          <p>
            Published <time dateTime={frontmatter.publishedTime}>{published}</time>
            {modified && modified !== published ? (
              <>
                {" · Updated "}
                <time dateTime={frontmatter.modifiedTime}>{modified}</time>
              </>
            ) : null}
          </p>
        ) : null}

        <MarkdownBody nodes={nodes} />
        {children}
      </article>
    </>
  );
}
