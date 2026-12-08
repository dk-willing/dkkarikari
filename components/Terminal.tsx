"use client";

import { useEffect, useState, type ReactNode } from "react";
import { site, firstName } from "@/data/site";
import { toggleTheme } from "./theme";
import { shortHash } from "./Journey";

// Add a command here and a button for it appears automatically
export const COMMANDS: Record<string, () => ReactNode> = {
  whoami: () => `${site.name} - ${site.role}, ${site.location}`,
  work: () => site.projects.map((p) => `→ ${p.name.padEnd(14)} ${p.desc} [${p.status}]`).join("\n"),
  projects: () =>
    site.projects.map((p) => (
      <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
    )),
  stack: () =>
    site.stack
      .flatMap((g) =>
        g.sub
          ? g.sub.map((s) => `${(`${g.group} (${s.name}):`).padEnd(22)}${s.items.map((t) => t.name).join(", ")}`)
          : [`${(g.group + ":").padEnd(22)}${(g.items ?? []).map((t) => t.name).join(", ")}`]
      )
      .join("\n"),
  "git log": () =>
    site.journey
      .map((c, i) => `${shortHash(c.type + (c.scope ?? "") + c.message)} ${i === 0 ? "(HEAD -> main) " : ""}${c.type}${c.scope ? `(${c.scope})` : ""}: ${c.message}`)
      .join("\n"),
  "cat about.md": () => site.about,
  contact: () =>
    Object.entries(site.socials).map(([k, u]) => `${k.padEnd(9)} ${u.replace("mailto:", "")}`).join("\n"),
  theme: () => {
    const dark = toggleTheme();
    return <><span className="ok">✓</span> switched to {dark ? "dark" : "light"} mode</>;
  },
};

/** `request` changes (new id) whenever something outside asks the terminal to run a command. */
export default function Terminal({ request }: { request: { cmd: string; id: number } | null }) {
  const [cmd, setCmd] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [output, setOutput] = useState<ReactNode>(null);
  const [runId, setRunId] = useState(0);

  const run = (c: string) => {
    setCmd(c);
    setTyped("");
    setOutput(null);
    setRunId((n) => n + 1);
  };

  useEffect(() => {
    if (request) run(request.cmd);
  }, [request]);

  // typing animation, then show the result
  useEffect(() => {
    if (!cmd) return;
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(cmd.slice(0, i));
      if (i >= cmd.length) {
        clearInterval(t);
        setOutput(COMMANDS[cmd]());
      }
    }, 40);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runId]);

  return (
    <div className="term mono" id="terminal" role="region" aria-label="Interactive terminal">
      <div className="tbar">
        <i style={{ background: "#ff5f57" }} />
        <i style={{ background: "#febc2e" }} />
        <i style={{ background: "#28c840" }} />
        <span>{firstName}@server ~</span>
      </div>
      <div className="tout" aria-live="polite">
        {cmd && (
          <>
            <span className="pr">~ %</span> <span className={output === null ? "cur" : ""}>{typed}</span>
            {output !== null && <>{"\n\n"}{output}</>}
          </>
        )}
      </div>
      <div className="chips">
        <small>run</small>
        {Object.keys(COMMANDS).map((c) => (
          <button key={c} type="button" className={c === cmd ? "on" : ""} onClick={() => run(c)}>{c}</button>
        ))}
      </div>
    </div>
  );
}
