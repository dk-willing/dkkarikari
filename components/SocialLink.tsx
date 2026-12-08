"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/data/site";
import { githubUser } from "@/lib/github-user";
import { SocialIcon, VerifiedBadge } from "./SocialIcons";

type Platform = "linkedin" | "x" | "github" | "email";

const BADGE_COLOR: Record<string, string> = { linkedin: "#0a66c2", x: "#1d9bf0" };

/** What to show as the handle on each card, worked out from your links in data/site.ts */
function handleFor(p: Platform) {
  const url = site.socials[p];
  if (p === "email") return url.replace(/^mailto:/, "");
  const path = url.replace(/^https?:\/\/(www\.)?[^/]+\//, "").replace(/\/+$/, "");
  if (p === "linkedin") return `linkedin.com/${path}`;
  return `@${path.split("/").pop()}`;
}

/**
 * A social link that shows a small profile card on hover or keyboard focus.
 * `placement` puts the card below (bio links) or above (footer icons) the link.
 */
export default function SocialLink({
  platform,
  children,
  className,
  placement = "below",
  githubTotal,
  ariaLabel,
}: {
  platform: Platform;
  children: ReactNode;
  className?: string;
  placement?: "below" | "above";
  githubTotal?: number;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [avatarOk, setAvatarOk] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const profile = site.profiles[platform];
  const href = site.socials[platform];
  const external = platform !== "email";

  const show = () => { if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(true), 120); };
  const hide = () => { if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 140); };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const tagline =
    platform === "github" && githubTotal ? `${githubTotal.toLocaleString("en-US")} contributions in the last year` : profile.tagline;

  return (
    <span className={`soc${open ? " open" : ""} soc-${placement}`} onMouseEnter={show} onMouseLeave={hide}>
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        onFocus={show}
        onBlur={hide}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
      {/* the card itself is a link too, so people can move onto it and click */}
      <a
        className="scard"
        href={href}
        tabIndex={-1}
        aria-hidden={!open}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span className="scard-body">
          <span className="scard-av">
            {open && avatarOk && githubUser ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`https://github.com/${githubUser}.png?size=96`} alt="" width={30} height={30} onError={() => setAvatarOk(false)} />
            ) : (
              site.initials
            )}
          </span>
          <span className="scard-id">
            <span className="scard-name">
              {site.name}
              {profile.verified && <VerifiedBadge size={13} color={BADGE_COLOR[platform]} />}
            </span>
            <span className="scard-handle mono"><SocialIcon name={platform} size={10} /> {handleFor(platform)}</span>
          </span>
        </span>
        <span className="scard-line">{tagline}</span>
        <span className="scard-cta mono">
          {profile.cta} <span className="scard-arrow">{external ? "↗" : "→"}</span>
        </span>
      </a>
    </span>
  );
}
