"use client";

import { useEffect, useRef, useState } from "react";

const KEY = "folio-loaded";
// Remembers the loader played, even when moving between pages without a reload
let playedThisVisit = false;

function alreadyPlayed() {
  if (playedThisVisit) return true;
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

function markPlayed() {
  playedThisVisit = true;
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {}
}

/**
 * Light loading screen: a ball bounces towards a hoop while the percentage counts up.
 * It plays only on the first open of the site in a tab, not when moving between pages.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    if (alreadyPlayed()) {
      setSkip(true);
      onDone();
      return;
    }
    let p = 0;
    let fade: ReturnType<typeof setTimeout>;
    const t = setInterval(() => {
      p = Math.min(100, p + Math.ceil(Math.random() * 9));
      setProgress(p);
      if (p >= 100) {
        clearInterval(t);
        fade = setTimeout(() => {
          markPlayed();
          setDone(true);
          onDone();
        }, 250);
      }
    }, 60);
    return () => {
      clearInterval(t);
      clearTimeout(fade);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (skip) return null;

  return (
    <div className={`loader${done ? " done" : ""}`} aria-hidden="true">
      <div className="ld mono">
        <b>{progress}%</b>
        <div className="ld-sub">loading</div>
        <div className="track">
          <span className="dot" style={{ left: `calc(${progress}% - ${progress * 0.09}px)` }} />
          <span className="goal" />
        </div>
        <div className="ld-cap">warming up the folio</div>
      </div>
    </div>
  );
}
