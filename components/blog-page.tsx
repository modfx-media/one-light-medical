import Link from "next/link";

import { BlogImage } from "@/components/blog-image";
import { BlogIndex } from "@/components/blog-index";
import { JsonLd } from "@/components/json-ld";
import { formatBlogDate, getBlogCards } from "@/lib/blog";
import { mergeCmsCards } from "@/lib/cms/listed-posts";
import { getPageSchema } from "@/lib/schema";
import { blogContent, type BlogContent } from "@/lib/cms/content/blog";
import { BUSINESS } from "@/lib/site";

export async function BlogPage({ content = blogContent }: { content?: BlogContent } = {}) {
  const posts = await mergeCmsCards(getBlogCards());
  const [featured, ...rest] = posts;

  return (
    <div className="blog">
      <JsonLd graphs={getPageSchema("/blog/")} />

      <section className="blog-hero">
        <div className="wrap">
          <p className="blog-crumb">
            <Link href="/">{content.crumbHome}</Link>
            <span>/</span>
            {content.crumbCurrent}
          </p>
          <p className="blog-badge">{content.badge}</p>
          <p className="blog-mast">
            {content.mastLead} <em>{content.mastEm}</em>
          </p>
          <h1 className="blog-sr">{content.h1}</h1>
          <p className="blog-lead">{content.lead}</p>
        </div>
      </section>

      {featured ? (
        <section className="blog-featured">
          <div className="wrap">
            <article className="blog-feature-card">
              <figure>
                <BlogImage
                  src={featured.src}
                  alt={featured.alt}
                  sizes="(max-width: 900px) 100vw, 45vw"
                  preload
                />
              </figure>
              <div>
                <p className="blog-meta">
                  <span>{content.latest}</span>
                  {featured.publishedTime ? (
                    <time dateTime={featured.publishedTime}>
                      {formatBlogDate(featured.publishedTime)}
                    </time>
                  ) : null}
                  <span>{featured.topic}</span>
                </p>
                <h2>
                  <Link href={featured.path}>{featured.h1}</Link>
                </h2>
                <p>{featured.excerpt}</p>
                <Link href={featured.path} className="btn btn-gradient">
                  {content.read}
                </Link>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      <BlogIndex posts={rest} />

      <section className="blog-cta">
        <div className="wrap blog-cta-grid">
          <div>
            <h2>{content.ctaTitle}</h2>
            <p>{content.ctaBody}</p>
            <Link href={content.ctaHref} className="btn btn-gradient">
              {content.ctaLabel}
            </Link>
          </div>
          <div className="blog-cta-contact">
            <p className="blog-kicker">{content.callKicker}</p>
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
            <p>
              {BUSINESS.streetAddress}
              <br />
              {BUSINESS.addressLocality}, {BUSINESS.addressRegion} {BUSINESS.postalCode}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
