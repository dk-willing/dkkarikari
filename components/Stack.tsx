"use client";

import { useRef } from "react";
import { site } from "@/data/site";
import StackIcon from "./StackIcon";

/** A chip you can pick up and drag around; it springs back when you let go. */
function Chip({ name, icon }: { name: string; icon?: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);

  const onDown = (e: React.PointerEvent<HTMLLIElement>) => {
    const el = ref.current;
    if (!el) return;
    el.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    el.classList.add("dragging");
  };

  const onMove = (e: React.PointerEvent<HTMLLIElement>) => {
    const el = ref.current;
    if (!el || !start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    el.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-8, Math.min(8, dx / 12))}deg) scale(1.06)`;
  };

  const onUp = () => {
    const el = ref.current;
    if (!el || !start.current) return;
    start.current = null;
    el.classList.remove("dragging");
    el.style.transform = ""; // CSS transition springs it home
  };

  return (
    <li ref={ref} className="schip" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
      <StackIcon icon={icon} name={name} />
      <span>{name}</span>
    </li>
  );
}

export default function Stack() {
  return (
    <section aria-labelledby="stack">
      <h2 className="sec mono" id="stack">## stack</h2>
      <div className="stack">
        {site.stack.map((g) => (
          <div className="srow" key={g.group}>
            <div className="smargin mono">{g.group.toLowerCase()}</div>
            {g.sub ? (
              <div className="ssubs">
                {g.sub.map((s) => (
                  <div className="ssub" key={s.name}>
                    <div className="ssub-name mono">{s.name.toLowerCase()}</div>
                    <ul className="schips">
                      {s.items.map((t) => (
                        <Chip key={t.name} name={t.name} icon={t.icon} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="schips">
                {(g.items ?? []).map((t) => (
                  <Chip key={t.name} name={t.name} icon={t.icon} />
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
