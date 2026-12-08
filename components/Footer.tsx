"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import SocialLink from "./SocialLink";
import { SocialIcon } from "./SocialIcons";

function useClock() {
  const [time, setTime] = useState("—:—");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date()
          .toLocaleTimeString("en-US", { timeZone: site.timezone, hour: "numeric", minute: "2-digit" })
          .toLowerCase()
          .replace(" ", "")
      );
    tick();
    const t = setInterval(tick, 10_000);
    return () => clearInterval(t);
  }, []);
  return time;
}

export default function Footer({ githubTotal }: { githubTotal?: number }) {
  const time = useClock();

  return (
    <footer>
      <div className="wrap">
        <div className="clock mono">
          <b>{time}</b> {site.tzShort} in {site.location}
        </div>
        <div className="socials">
          {(["linkedin", "x", "github", "email"] as const).map((k) => (
            <SocialLink key={k} platform={k} placement="above" githubTotal={githubTotal} ariaLabel={site.profiles[k].label}>
              <SocialIcon name={k} />
            </SocialLink>
          ))}
          <a href={site.cv} target="_blank" rel="noopener noreferrer" aria-label="CV" title="CV">
            <SocialIcon name="cv" />
          </a>
        </div>
      </div>
    </footer>
  );
}
