import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getPost, getPosts, formatDate } from "@/lib/posts";
import { site } from "@/data/site";
import { jsonLd, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.summary,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: {
      title: post.meta.title,
      description: post.meta.summary,
      type: "article",
      url: `/writing/${slug}`,
      publishedTime: post.meta.date || undefined,
      authors: [site.name],
    },
    twitter: { card: "summary_large_image", title: post.meta.title, description: post.meta.summary },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const all = getPosts();
  const i = all.findIndex((p) => p.slug === slug);
  const newer = all[i - 1];
  const older = all[i + 1];

  return (
    <>
      <Nav />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.meta.title,
            description: post.meta.summary,
            datePublished: post.meta.date || undefined,
            url: `${siteUrl}/writing/${slug}`,
            mainEntityOfPage: `${siteUrl}/writing/${slug}`,
            image: `${siteUrl}/opengraph-image.png`,
            author: { "@type": "Person", name: site.name, url: siteUrl },
          })}
        />
        <article className="wrap post">
          <Link href="/writing" className="back mono">← all writing</Link>
          <h1 className="post-title">{post.meta.title}</h1>
          <div className="post-meta mono">
            <time dateTime={post.meta.date}>{formatDate(post.meta.date, true)}</time>
            <span>·</span>
            <span>{post.meta.readingTime} min read</span>
          </div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          {/* previous = older post (left), next = newer post (right) */}
          <nav className="post-nav" aria-label="More posts">
            {older ? (
              <Link href={`/writing/${older.slug}`} className="l" rel="prev"><small className="mono">← previous</small>{older.title}</Link>
            ) : <span />}
            {newer ? (
              <Link href={`/writing/${newer.slug}`} className="r" rel="next"><small className="mono">next →</small>{newer.title}</Link>
            ) : <span />}
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
