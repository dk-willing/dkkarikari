"use client";

import { useCallback, useEffect, useState } from "react";
import Loader from "./Loader";
import Nav from "./Nav";
import Hero from "./Hero";
import Showcase from "./Showcase";
import Terminal from "./Terminal";
import Projects from "./Projects";
import Stack from "./Stack";
import Journey from "./Journey";
import type { PostMeta } from "@/lib/posts";
import type { Contributions as ContribData } from "@/lib/github";
import Contributions from "./Contributions";
import Footer from "./Footer";
import CommandPalette from "./CommandPalette";

export default function Portfolio({ posts, contributions }: { posts: PostMeta[]; contributions: ContribData }) {
  const [termRequest, setTermRequest] = useState<{ cmd: string; id: number } | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const runCommand = useCallback((cmd: string, scroll = false) => {
    setTermRequest({ cmd, id: Date.now() });
    if (scroll) document.getElementById("terminal")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const runFromPalette = useCallback((cmd: string) => runCommand(cmd, true), [runCommand]);

  // Arriving from another page via your name in the header: start at the top
  useEffect(() => {
    try {
      if (sessionStorage.getItem("scroll-top")) {
        sessionStorage.removeItem("scroll-top");
        window.scrollTo(0, 0);
      }
    } catch {}
  }, []);

  // ⌘K / Ctrl+K opens the command palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Loader onDone={() => runCommand("whoami")} />
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main id="top">
        <div className="wrap">
          <Showcase />
          <Hero githubTotal={contributions?.total} />
          <Terminal request={termRequest} />
          <Stack />
          <Journey />
          <Projects posts={posts} />
          <Contributions data={contributions} />
        </div>
      </main>
      <Footer githubTotal={contributions?.total} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onRunCommand={runFromPalette} />
    </>
  );
}
