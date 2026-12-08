import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

const fmt = (d: string) => {
  if (!d) return "";
  const [y, m] = d.split("-").map(Number);
  return new Date(y, (m || 1) - 1, 1).toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

export default function PostList({ posts, withSummary = false }: { posts: PostMeta[]; withSummary?: boolean }) {
  if (posts.length === 0) return <p className="empty-posts">No posts yet.</p>;
  return (
    <ul className="writing">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/writing/${post.slug}`}>
            <span className="pl-main">
              <span className="pl-title">{post.title}</span>
              {withSummary && post.summary && <span className="pl-sum">{post.summary}</span>}
            </span>
            <time className="mono" dateTime={post.date}>{fmt(post.date)}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
