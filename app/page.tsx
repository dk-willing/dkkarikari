import Portfolio from "@/components/Portfolio";
import { getPosts } from "@/lib/posts";
import { getContributions } from "@/lib/github";
import { jsonLd, personJsonLd } from "@/lib/seo";

export default async function Home() {
  const contributions = await getContributions();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personJsonLd())} />
      <Portfolio posts={getPosts()} contributions={contributions} />
    </>
  );
}
