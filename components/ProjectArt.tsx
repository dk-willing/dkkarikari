import Image from "next/image";
import type { Project } from "@/data/site";

/**
 * Shows the project's screenshot if it has one, otherwise a drawn placeholder.
 * Screenshots go through next/image, so they're resized, served as AVIF/WebP and lazy-loaded.
 */
export default function ProjectArt({
  project,
  id,
  sizes = "(max-width: 600px) 100vw, 552px",
  priority = false,
}: {
  project: Pick<Project, "image" | "colors">;
  id: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (project.image) {
    return (
      <span className="art art-img">
        <Image src={project.image} alt="" fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      </span>
    );
  }
  const [bg, accent, fade = "#ffffff"] = project.colors;
  return (
    <svg className="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bg} />
          <stop offset="1" stopColor={fade} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#g-${id})`} />
      <rect x="40" y="30" width="240" height="150" rx="8" fill="#fff" stroke="rgba(0,0,0,.08)" />
      <rect x="40" y="30" width="240" height="16" rx="8" fill="#f3f2ef" />
      <circle cx="50" cy="38" r="2.5" fill="#ff5f57" />
      <circle cx="58" cy="38" r="2.5" fill="#febc2e" />
      <circle cx="66" cy="38" r="2.5" fill="#28c840" />
      <rect x="58" y="62" width="90" height="10" rx="3" fill="#1a1a1a" />
      <rect x="58" y="78" width="70" height="6" rx="3" fill="#cfcdc7" />
      <rect x="58" y="96" width="44" height="12" rx="4" fill={accent} />
      <circle cx="220" cy="92" r="30" fill={accent} opacity=".15" />
      <circle cx="220" cy="92" r="16" fill={accent} opacity=".6" />
      {[58, 128, 198].map((x) => (
        <rect key={x} x={x} y="130" width="60" height="34" rx="4" fill="#f3f2ef" />
      ))}
    </svg>
  );
}
