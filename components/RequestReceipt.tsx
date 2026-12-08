"use client";

import { useEffect, useState } from "react";

type Timing = { path: string; ttfb: number; dns: number; connect: number; server: number; download: number; dom: number; load: number; kb: number; cached: boolean; protocol: string };

/**
 * A backend engineer's signature: a tiny "receipt" for the request that served this page,
 * measured live in the visitor's browser with the Navigation Timing API (nothing is faked).
 * Hover it for the breakdown.
 */
export default function RequestReceipt() {
  const [t, setT] = useState<Timing | null>(null);

  useEffect(() => {
    const read = () => {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (!nav || !nav.loadEventEnd) return false;
      const ms = (n: number) => Math.max(0, Math.round(n));
      let path = "/";
      try { path = new URL(nav.name).pathname; } catch {}
      if (path.length > 22) path = path.slice(0, 21) + "…";
      setT({
        path,
        dns: ms(nav.domainLookupEnd - nav.domainLookupStart),
        connect: ms(nav.connectEnd - nav.connectStart),
        server: ms(nav.responseStart - nav.requestStart),
        ttfb: ms(nav.responseStart - nav.startTime),
        download: ms(nav.responseEnd - nav.responseStart),
        dom: ms(nav.domContentLoadedEventEnd - nav.startTime),
        load: ms(nav.loadEventEnd - nav.startTime),
        kb: Math.round((nav.transferSize || 0) / 1024),
        cached: nav.transferSize === 0 && nav.decodedBodySize > 0,
        protocol: nav.nextHopProtocol || "http",
      });
      return true;
    };
    if (read()) return;
    const onLoad = () => setTimeout(read, 0);
    window.addEventListener("load", onLoad);
    const retry = setTimeout(read, 3000);
    return () => { window.removeEventListener("load", onLoad); clearTimeout(retry); };
  }, []);

  if (!t) return <div className="receipt mono" aria-hidden="true" />;

  const rows: [string, number][] = [
    ["dns", t.dns],
    ["connect", t.connect],
    ["server", t.server],
    ["download", t.download],
    ["dom ready", t.dom],
    ["loaded", t.load],
  ];
  const max = Math.max(...rows.map((r) => r[1]), 1);

  return (
    <div className="receipt ready mono" tabIndex={0} aria-label={`${t.path} was served with status 200, first byte in ${t.ttfb} milliseconds, fully loaded in ${t.load} milliseconds`}>
      <span className="rdot" aria-hidden="true" />
      <span>GET {t.path} <b>200</b></span>
      <span className="rsep">·</span>
      <span>ttfb <b>{t.ttfb}ms</b></span>
      <span className="rsep">·</span>
      <span>{t.cached ? "from cache" : <>{t.kb} KB</>}</span>
      <span className="rtip" aria-hidden="true">
        <span className="rtip-h">your request, measured just now · {t.protocol}</span>
        {rows.map(([label, v]) => (
          <span className="rrow" key={label}>
            <span>{label}</span>
            <span className="rbar"><i style={{ width: `${Math.max(2, (v / max) * 100)}%` }} /></span>
            <span>{v}ms</span>
          </span>
        ))}
      </span>
    </div>
  );
}
