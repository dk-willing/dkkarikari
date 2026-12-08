"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import ProjectArt from "./ProjectArt";

/**
 * Fanned stack of screenshots. The front card is in the middle; the rest tilt out behind it.
 * Click / swipe / arrow keys bring a card to the front. Clicking the front card opens its link.
 */
export default function Showcase() {
  const items = site.showcase;
  const [active, setActive] = useState(Math.floor(items.length / 2));
  const [paused, setPaused] = useState(false);
  const swipe = useRef<number | null>(null);
  const swiped = useRef(false);

  const go = (i: number) => setActive((i + items.length) % items.length);

  // gently cycle through the cards until someone interacts
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), 3500);
    return () => clearInterval(t);
  }, [paused, items.length]);

  return (
    <div
      className="showcase"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project screenshots"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { setPaused(true); go(active + 1); }
        if (e.key === "ArrowLeft") { setPaused(true); go(active - 1); }
      }}
      onPointerDown={(e) => { swipe.current = e.clientX; swiped.current = false; }}
      onPointerUp={(e) => {
        const start = swipe.current;
        swipe.current = null;
        if (start === null) return;
        const dx = e.clientX - start;
        if (Math.abs(dx) > 40) { swiped.current = true; setPaused(true); go(active + (dx < 0 ? 1 : -1)); }
      }}
    >
      {items.map((item, i) => {
        // signed distance from the front card, wrapped so the fan stays balanced
        let o = i - active;
        const half = items.length / 2;
        if (o > half) o -= items.length;
        if (o < -half) o += items.length;
        const abs = Math.abs(o);
        const isFront = o === 0;

        return (
          <a
            key={item.title}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`shot-card${isFront ? " front" : ""}`}
            style={{ ["--o" as string]: o, ["--a" as string]: abs, zIndex: 10 - abs }}
            aria-label={isFront ? `Open ${item.title}` : `Show ${item.title}`}
            tabIndex={isFront ? 0 : -1}
            draggable={false}
            onClick={(e) => {
              if (swiped.current) { e.preventDefault(); swiped.current = false; return; }
              if (!isFront) {
                e.preventDefault();
                setPaused(true);
                go(i);
              }
            }}
          >
            <ProjectArt project={item} id={`sc${i}`} sizes="(max-width: 520px) 60vw, 240px" priority={isFront} />
          </a>
        );
      })}
      <div className="shot-caption mono" aria-live="polite">{items[active]?.title}</div>
    </div>
  );
}
