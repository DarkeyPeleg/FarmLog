import { CloudRain, CloudSun } from "@phosphor-icons/react/ssr";
import { localTodayIso } from "@/lib/calendar";
import { formatDate } from "@/lib/utils";
import { SAMPLE_FORECAST, type ForecastDay } from "@/lib/weather-mock";

function DayIcon({ rainPct }: { rainPct: number }) {
  const className = "size-5 text-primary";
  if (rainPct >= 70) {
    return <CloudRain className={className} weight="regular" />;
  }
  return <CloudSun className={className} weight="regular" />;
}

function DayMeta({ day }: { day: ForecastDay }) {
  return (
    <p className="text-[13px] text-muted-foreground">
      Rain {day.rainPct}% · Humidity {day.humidityPct}% · Wind {day.windKmh}{" "}
      km/h
    </p>
  );
}

export function WeatherForecast() {
  const today = localTodayIso();
  const [first, ...rest] = SAMPLE_FORECAST;

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-md border border-border bg-card p-4 md:p-5">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary"
          >
            <DayIcon rainPct={first.rainPct} />
          </span>
          <div>
            <p className="text-sm text-muted-foreground">
              {first.date === today ? "Today" : formatDate(first.date)}
            </p>
            <p className="mt-1 font-mono text-[28px] font-semibold tabular-nums leading-none tracking-tight md:text-[32px]">
              {first.lowC}° to {first.highC}°C
            </p>
            <div className="mt-2">
              <DayMeta day={first} />
            </div>
          </div>
        </div>
      </section>

      <ul className="overflow-hidden rounded-md border border-border bg-card">
        {rest.map((day) => (
          <li
            key={day.date}
            className="flex items-start gap-3 border-b border-border p-4 last:border-b-0"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary"
            >
              <DayIcon rainPct={day.rainPct} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <p className="font-medium">
                  {day.date === today ? "Today" : formatDate(day.date)}
                </p>
                <p className="shrink-0 font-mono text-sm tabular-nums md:text-base">
                  {day.lowC}° to {day.highC}°C
                </p>
              </div>
              <div className="mt-1">
                <DayMeta day={day} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
