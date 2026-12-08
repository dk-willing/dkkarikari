"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/data/site";
import { toggleTheme } from "./theme";

/** onOpenPalette is optional: pages without the command palette simply hide the ⌘K button. */
export default function Nav({ onOpenPalette }: { onOpenPalette?: () => void }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const pathname = usePathname();
  const router = useRouter();

  // Your name always goes to the very top of the homepage
  const goHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let "open in new tab" work
    e.preventDefault();
    close();
    if (pathname === "/") {
      history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      try { sessionStorage.setItem("scroll-top", "1"); } catch {}
      router.push("/", { scroll: false });
    }
  };

  // close the mobile menu with Escape or when the screen gets wide
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onResize = () => window.innerWidth > 600 && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header>
      <div className="nav mono">
        <Link className="brand" href="/" onClick={goHome}>{site.name.toLowerCase()}</Link>
        <nav>
          <Link href="/#projects">work</Link>
          <Link href="/#stack">stack</Link>
          <Link href="/writing">writing</Link>
          <a href="#" className="soon" onClick={(e) => e.preventDefault()}>experiments<sup>soon</sup></a>
        </nav>
        <div className="tools">
          <a className="cv-link" href={site.cv} target="_blank" rel="noopener noreferrer">cv</a>
          {onOpenPalette && (
            <button className="kbd" onClick={onOpenPalette} aria-label="Open command palette">⌘K</button>
          )}
          <button onClick={() => toggleTheme()} aria-label="Toggle theme">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
          <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mnav mono${open ? " open" : ""}`}>
        <Link href="/#projects" onClick={close}>work</Link>
        <Link href="/#stack" onClick={close}>stack</Link>
        <Link href="/writing" onClick={close}>writing</Link>
        <a href="#" onClick={(e) => e.preventDefault()}>experiments <small className="soon-tag">soon</small></a>
        <a href={site.cv} target="_blank" rel="noopener noreferrer" onClick={close}>cv <small>↗</small></a>
      </div>
    </header>
  );
}
