"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/data/site";
import { toggleTheme } from "./theme";
import { COMMANDS } from "./Terminal";

type Action = { label: string; hint: string; run: () => void };

export default function CommandPalette({
  open,
  onClose,
  onRunCommand,
}: {
  open: boolean;
  onClose: () => void;
  onRunCommand: (cmd: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: Action[] = useMemo(() => {
    const openUrl = (u: string) => () => window.open(u, "_blank", "noopener");
    return [
      { label: "Go to projects", hint: "nav", run: () => (location.hash = "projects") },
      { label: "Go to stack", hint: "nav", run: () => (location.hash = "stack") },
      { label: "Read my writing", hint: "nav", run: () => (location.href = "/writing") },
      { label: "Toggle theme", hint: "theme", run: () => toggleTheme() },
      { label: "Book a call", hint: "link", run: openUrl(site.booking) },
      { label: "Open CV", hint: "link", run: openUrl(site.cv) },
      ...Object.entries(site.socials).map(([k, u]) => ({ label: `Open ${k}`, hint: "social", run: openUrl(u) })),
      ...Object.keys(COMMANDS).map((c) => ({ label: `Run ${c}`, hint: "terminal", run: () => onRunCommand(c) })),
    ];
  }, [onRunCommand]);

  const items = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQuery("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  const pick = (i: number) => {
    const a = items[i];
    onClose();
    a?.run();
  };

  if (!open) return null;

  return (
    <div className="pal" role="dialog" aria-modal="true" aria-label="Command palette" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pbox">
        <input
          ref={inputRef}
          value={query}
          placeholder="Type a command or search…"
          autoComplete="off"
          onChange={(e) => { setQuery(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % Math.max(items.length, 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + items.length) % Math.max(items.length, 1)); }
            else if (e.key === "Enter") pick(sel);
          }}
        />
        <div className="plist">
          {items.length === 0 && <div className="empty">No matches</div>}
          {items.map((a, i) => (
            <button key={a.label} type="button" className={i === sel ? "sel" : ""} onClick={() => pick(i)} onMouseEnter={() => setSel(i)}>
              <span>{a.label}</span>
              <small className="mono">{a.hint}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
