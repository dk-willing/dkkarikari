import Link from "next/link";
import { site } from "@/data/site";
import type { PostMeta } from "@/lib/posts";
import ProjectArt from "./ProjectArt";
import PostList from "./PostList";

export default function Projects({ posts }: { posts: PostMeta[] }) {
  return (
    <>
      <h2 className="sec mono" id="projects">## projects</h2>
      <div className="grid">
        {site.projects.map((p, i) => (
          <a key={p.name} className={`card${p.big ? " big" : ""}`} href={p.url} target="_blank" rel="noopener noreferrer">
            <ProjectArt project={p} id={`c${i}`} />
            <span className={`tag mono${p.status === "live" ? " live" : ""}`}>{p.status}</span>
            <div className="meta">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="sec-row" style={{ marginTop: 64 }}>
        <h2 className="sec mono" id="writing">## writing</h2>
        <Link href="/writing" className="more mono">all posts →</Link>
      </div>
      <PostList posts={posts.slice(0, 3)} />
    </>
  );
}
