/**
 * Emits native JSON-LD for the current page.
 *
 * Graphs are built in lib/schema.ts from verified clinic facts and route
 * metadata. "<" is escaped so a stray character cannot close the script tag.
 */
function serialize(graph: unknown): string {
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}

export function JsonLd({ graphs }: { graphs: unknown[] }) {
  return (
    <>
      {graphs.map((graph, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serialize(graph) }}
        />
      ))}
    </>
  );
}
