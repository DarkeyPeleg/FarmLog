import { CaretLeft, CaretRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  WEEKDAYS,
  formatMonthTitle,
  localTodayIso,
  monthGrid,
  shiftMonth,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";

export function MonthCalendar({
  month,
  selectedDay,
  counts,
}: {
  month: string;
  selectedDay: string;
  counts: Record<string, number>;
}) {
  const cells = monthGrid(month);
  const today = localTodayIso();
  const previous = shiftMonth(month, -1);
  const next = shiftMonth(month, 1);

  return (
    <section className="rounded-md border border-border bg-card p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link
          href={`/calendar?month=${previous}`}
          className={buttonVariants({ variant: "outline", size: "icon" })}
          aria-label="Previous month"
        >
          <CaretLeft className="size-5" weight="regular" />
        </Link>
        <h2 className="text-lg font-semibold">{formatMonthTitle(month)}</h2>
        <Link
          href={`/calendar?month=${next}`}
          className={buttonVariants({ variant: "outline", size: "icon" })}
          aria-label="Next month"
        >
          <CaretRight className="size-5" weight="regular" />
        </Link>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((label) => (
          <div
            key={label}
            className="py-1 text-center text-[12px] font-medium text-muted-foreground"
          >
            {label}
          </div>
        ))}
        {cells.map((cell) => {
          const selected = cell.iso === selectedDay;
          const isToday = cell.iso === today;
          const count = counts[cell.iso] ?? 0;
          return (
            <Link
              key={cell.iso}
              href={`/calendar?month=${cell.iso.slice(0, 7)}&day=${cell.iso}`}
              aria-current={selected ? "date" : undefined}
              aria-label={`${cell.iso}${count ? `, ${count} tasks` : ""}`}
              className={cn(
                "flex min-h-11 cursor-pointer flex-col items-center justify-center rounded-md px-1 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                cell.inMonth
                  ? "text-foreground"
                  : "text-muted-foreground/60",
                selected
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary",
                isToday && !selected && "ring-1 ring-border",
              )}
            >
              <span className="font-medium tabular-nums">{cell.day}</span>
              {count > 0 ? (
                <span
                  className={cn(
                    "mt-0.5 text-[10px] tabular-nums",
                    selected ? "text-primary-foreground" : "text-primary",
                  )}
                >
                  {count}
                </span>
              ) : (
                <span className="mt-0.5 h-3" />
              )}
            </Link>
          );
        })}
      </div>
      {selectedDay !== today ? (
        <Link
          href={`/calendar?month=${today.slice(0, 7)}&day=${today}`}
          className="mt-3 inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground"
        >
          Today
        </Link>
      ) : null}
    </section>
  );
}
