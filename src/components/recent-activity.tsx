import {
  Basket,
  Broom,
  Drop,
  Flask,
  Package,
  Plant,
  SprayBottle,
  Truck,
  Users,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import type { RecentLog } from "@/lib/queries";
import { formatDate, formatGhs } from "@/lib/utils";

function ActivityIcon({ type }: { type: string }) {
  const className = "size-4 text-primary";
  switch (type) {
    case "seed":
    case "seed_planting":
      return <Plant className={className} weight="regular" />;
    case "fertilizer":
      return <Flask className={className} weight="regular" />;
    case "pesticide":
    case "pesticide_fungicide":
      return <SprayBottle className={className} weight="regular" />;
    case "weeding":
      return <Broom className={className} weight="regular" />;
    case "irrigation":
      return <Drop className={className} weight="regular" />;
    case "labour":
      return <Users className={className} weight="regular" />;
    case "transport":
      return <Truck className={className} weight="regular" />;
    default:
      return <Package className={className} weight="regular" />;
  }
}

export function RecentActivity({ logs }: { logs: RecentLog[] }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Recent activity</h2>
      {logs.length === 0 ? (
        <div className="mt-3">
          <EmptyState message="No activity yet." />
        </div>
      ) : (
        <ul className="mt-3 overflow-hidden rounded-md border border-border bg-card">
          {logs.map((row) => {
            const meta = [formatDate(row.date), row.plotName, row.detail]
              .filter((part) => Boolean(part))
              .join(" · ");

            return (
              <li key={`${row.kind}-${row.id}`} className="border-b border-border last:border-b-0">
                <Link
                  href={`/plots/${row.plotId}`}
                  className="flex gap-3 p-4 transition-colors duration-200 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary"
                  >
                    {row.kind === "harvest" ? (
                      <Basket className="size-4 text-primary" weight="regular" />
                    ) : (
                      <ActivityIcon type={row.activityType ?? ""} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-medium">{row.title}</p>
                      <p className="shrink-0 font-mono text-sm tabular-nums md:text-base">
                        {formatGhs(row.amount)}
                      </p>
                    </div>
                    <p className="mt-1 min-w-0 truncate text-[13px] text-muted-foreground">
                      {meta}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
