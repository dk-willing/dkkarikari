"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

/** Short, stable "commit hash" made from the message (decorative). */
export function shortHash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

/** Your career as a `git log`: newest commit on top, HEAD on the latest one. */
export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const [seen, setSeen] = useState(false);

  // reveal the commits one by one when the section scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="journey" className="journey">
      <div className="sec-row">
        <h2 className="sec mono" id="journey">## git log</h2>
        <span className="more mono">--career</span>
      </div>
      <ol ref={ref} className={`glog${seen ? " seen" : ""}`}>
        {site.journey.map((c, i) => (
          <li key={c.message} className={`gc${i === 0 ? " head" : ""}${c.type === "init" ? " root" : ""}`} style={{ ["--i" as string]: i }}>
            <span className="gnode" aria-hidden="true" />
            <div className="gtop mono">
              <span className="ghash">{shortHash(c.type + (c.scope ?? "") + c.message)}</span>
              {i === 0 && <span className="gref">HEAD → main</span>}
              {c.date && <span className="gdate">{c.date}</span>}
            </div>
            <div className="gmsg">
              <span className={`gtype mono t-${c.type}`}>
                {c.type}
                {c.scope && <span className="gscope">({c.scope})</span>}:
              </span>{" "}
              {c.message}
            </div>
            {c.note && <p className="gnote">{c.note}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
