import { Link } from "@tanstack/react-router";
import type { Vegetable } from "@/data/vegetables";
import { peakMonths, type Region } from "@/data/regions";

const monthAbbr = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

interface SeasonalMatrixProps {
  vegetables: Vegetable[];
  region: Region;
  activeMonth: number;
  currentMonth: number;
  onMonthSelect: (month: number) => void;
}

export function SeasonalMatrix({
  vegetables,
  region,
  activeMonth,
  currentMonth,
  onMonthSelect,
}: SeasonalMatrixProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <caption className="sr-only">
          Peak months for each Brassicaceae vegetable in {region.name}
        </caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="sticky left-0 z-10 bg-card px-4 py-3 text-left font-medium text-muted-foreground"
            >
              Vegetable
            </th>
            {monthAbbr.map((m, i) => (
              <th key={m} scope="col" className="px-1 py-3">
                <button
                  type="button"
                  onClick={() => onMonthSelect(i)}
                  aria-pressed={i === activeMonth}
                  className={`w-full rounded-md px-1.5 py-1 text-xs font-medium transition-colors ${
                    i === activeMonth
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {m}
                  {i === currentMonth && <span className="ml-0.5 align-super text-[9px]">•</span>}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {vegetables.map((vegetable) => {
            const peaks = new Set(peakMonths(vegetable.seasonality, region));
            return (
              <tr key={vegetable.slug} className="border-t border-border/50">
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-card px-4 py-2 text-left font-normal"
                >
                  <Link
                    to="/vegetables/$slug"
                    params={{ slug: vegetable.slug }}
                    className="font-display font-medium text-foreground hover:text-primary"
                  >
                    {vegetable.name}
                  </Link>
                </th>
                {monthAbbr.map((m, i) => {
                  const active = peaks.has(i);
                  return (
                    <td key={m} className="px-1 py-2">
                      <div
                        title={`${vegetable.name} — ${m}: ${active ? "peak season" : "out of peak"}`}
                        className={`h-6 rounded-md transition-colors ${
                          active ? "bg-sage" : "bg-muted"
                        } ${i === activeMonth ? "ring-2 ring-primary ring-offset-1 ring-offset-card" : ""}`}
                      >
                        <span className="sr-only">
                          {active ? "Peak season" : "Not in peak season"}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
