import { formatDate } from "@/lib/utils";
import type { ForecastDay } from "@/lib/weather";

function num(value: number | null, suffix: string) {
  if (value === null || Number.isNaN(value)) {
    return "n/a";
  }
  return `${Math.round(value)}${suffix}`;
}

export function WeatherForecast({
  days,
  failed,
}: {
  days: ForecastDay[] | null;
  failed?: boolean;
}) {
  if (failed || !days || days.length === 0) {
    return (
      <section className="rounded-md border border-border bg-card p-4">
        <h2 className="text-lg font-semibold">7-day forecast</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Weather is unavailable for this plot right now.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-md border border-border bg-card p-4">
      <h2 className="text-lg font-semibold">7-day forecast</h2>
      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
        {days.map((day) => (
          <article
            key={day.date}
            className="rounded-md bg-secondary p-3 text-sm"
          >
            <p className="font-medium">{formatDate(day.date)}</p>
            <p className="mt-2 font-mono tabular-nums">
              {num(day.tempMinC, "°")} to {num(day.tempMaxC, "°C")}
            </p>
            <p className="mt-1 text-muted-foreground">
              Rain {num(day.rainChancePct, "%")}
            </p>
            <p className="text-muted-foreground">
              Humidity {num(day.humidityPct, "%")}
            </p>
            <p className="text-muted-foreground">
              Wind {num(day.windKmh, " km/h")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
