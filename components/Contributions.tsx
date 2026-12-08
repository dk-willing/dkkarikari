import type { Contributions as Data, Day } from "@/lib/github";
import { site } from "@/data/site";

const fmt = (d: string) => {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

/** Splits days into week columns (Sunday at the top), padding the first week so dates line up. */
function toWeeks(days: Day[]) {
  const weeks: (Day | null)[][] = [];
  if (days.length === 0) return weeks;
  const [y, m, d] = days[0].date.split("-").map(Number);
  const lead = new Date(y, m - 1, d).getDay();
  let week: (Day | null)[] = Array(lead).fill(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);
  return weeks;
}

export default function Contributions({ data }: { data: Data }) {
  // nothing to show (offline, or GitHub username not set yet) — keep the page clean
  if (!data) return null;
  const weeks = toWeeks(data.days);

  return (
    <section aria-labelledby="contributions" className="contrib">
      <div className="sec-row">
        <h2 className="sec mono" id="contributions">## contributions</h2>
        <a className="more mono" href={site.socials.github} target="_blank" rel="noopener noreferrer">github →</a>
      </div>
      <div className="cgrid" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }} role="img"
        aria-label={`${data.total} GitHub contributions in the last year`}>
        {weeks.map((week, w) => (
          <div className="cweek" key={w}>
            {Array.from({ length: 7 }, (_, i) => {
              const day = week[i];
              if (!day) return <span key={i} className="cday cpad" />;
              return (
                <span
                  key={i}
                  className="cday"
                  data-l={day.level}
                  title={`${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${fmt(day.date)}`}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p className="ctotal mono">{data.total.toLocaleString("en-US")} contributions in the last year</p>
    </section>
  );
}
