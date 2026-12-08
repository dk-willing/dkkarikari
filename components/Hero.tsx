"use client";

import { useRef, useState } from "react";
import { site, type Project } from "@/data/site";
import ProjectArt from "./ProjectArt";
import SocialLink from "./SocialLink";
import { VerifiedBadge } from "./SocialIcons";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Hero({ githubTotal }: { githubTotal?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<{ p: Project; x: number; y: number } | null>(null);

  const show = (project: Project) => (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const r = e.currentTarget.getBoundingClientRect();
    const w = wrap.getBoundingClientRect();
    const x = Math.max(0, Math.min(r.left - w.left + r.width / 2 - 110, w.width - 220));
    setPreview({ p: project, x, y: r.bottom - w.top + 8 });
  };
  const hide = () => setPreview(null);

  // Project link that shows a floating screenshot card on hover
  const projectLink = (project: Project) => (
    <a href={project.url} {...ext} onMouseEnter={show(project)} onFocus={show(project)} onMouseLeave={hide} onBlur={hide}>
      {project.name}
    </a>
  );

  const [p1, p2] = site.projects;

  return (
    <div ref={wrapRef} style={{ position: "relative" }}>
      <div className="who">
        <div className="avatar">{site.initials}</div>
        <div className="who-text">
          <h1>
            <a href={site.booking} {...ext}>{site.name}</a>
            <VerifiedBadge />
          </h1>
          <div className="upd mono">Software Engineer | {site.location}</div>
        </div>
      </div>

      <div className="bio">
        <p>
          I&apos;m a backend and DevOps engineer based in {site.location}. I&apos;m currently doing my National Service at{" "}
          <a href={site.company.url} {...ext}>{site.company.name}</a> on the backend and DevOps side - building APIs and
          keeping services deployed and running - after starting there as a frontend developer intern from November to
          December 2025.
        </p>
        <p>
          Having started on the frontend, I care about the whole path a request takes - from the interface people touch to
          the servers, pipelines and infrastructure behind it.
        </p>
        <p className="dim">
          In the open I&apos;ve shipped {projectLink(p1)} and {projectLink(p2)}.
        </p>
        <p>
          Say hi on <SocialLink platform="linkedin">LinkedIn</SocialLink>, <SocialLink platform="x">X</SocialLink>,{" "}
          <SocialLink platform="github" githubTotal={githubTotal}>GitHub</SocialLink>, or <SocialLink platform="email">email</SocialLink>.
        </p>
      </div>

      <div className={`pv${preview ? " show" : ""}`} style={preview ? { left: preview.x, top: preview.y } : undefined} aria-hidden="true">
        {preview && (
          <>
            <div className="shot"><ProjectArt project={preview.p} id="pv" sizes="220px" /></div>
            <small className="mono">{preview.p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</small>
          </>
        )}
      </div>
    </div>
  );
}
