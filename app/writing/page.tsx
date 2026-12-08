import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PostList from "@/components/PostList";
import { getPosts } from "@/lib/posts";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Writing",
  alternates: { canonical: "/writing" },
  description: `Notes on backend, DevOps and the web by ${site.name}.`,
};

export default function WritingIndex() {
  const posts = getPosts();
  return (
    <>
      <Nav />
      <main>
        <div className="wrap">
          <h1 className="page-title">Writing</h1>
          <p className="page-lede">Notes on backend, DevOps and building for the web.</p>
          <PostList posts={posts} withSummary />
        </div>
      </main>
      <Footer />
    </>
  );
}
