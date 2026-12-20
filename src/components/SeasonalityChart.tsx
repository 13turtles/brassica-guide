import type { Seasonality } from "@/data/vegetables";

interface SeasonalityChartProps {
  seasonality: Seasonality;
}

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function SeasonalityChart({ seasonality }: SeasonalityChartProps) {
  const currentMonth = new Date().getMonth();

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6">
      <h3 className="font-display text-lg font-semibold text-foreground">
        Seasonal Availability
      </h3>
      {seasonality.notes && (
        <p className="mt-1 text-sm text-muted-foreground">{seasonality.notes}</p>
      )}

      <div className="mt-5 space-y-5">
        <SeasonRow
          label="Northern Hemisphere"
          months={seasonality.northern}
          currentMonth={currentMonth}
        />
        <SeasonRow
          label="Southern Hemisphere"
          months={seasonality.southern}
          currentMonth={currentMonth}
        />
      </div>
    </div>
  );
}

interface SeasonRowProps {
  label: string;
  months: number[];
  currentMonth: number;
}

function SeasonRow({ label, months, currentMonth }: SeasonRowProps) {
  const set = new Set(months);

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-foreground">{label}</p>
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
        {monthNames.map((name, index) => {
          const active = set.has(index);
          const isCurrent = index === currentMonth;
          return (
            <div
              key={name}
              className={`flex flex-col items-center rounded-lg px-1 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-sage text-sage-foreground"
                  : "bg-muted text-muted-foreground"
              } ${isCurrent && active ? "ring-2 ring-primary ring-offset-1 ring-offset-background" : ""} ${
                isCurrent && !active ? "ring-1 ring-border" : ""
              }`}
            >
              <span>{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
