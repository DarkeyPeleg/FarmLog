import Link from "next/link";
import type { Plot } from "@/db/schema";
import type { ProfitResult } from "@/lib/profit-engine";
import {
  formatAcres,
  formatGhs,
  formatPct,
  toNumber,
} from "@/lib/utils";
import { plotStatusLabels } from "@/lib/validations";
import { StatusBadge } from "@/components/status-badge";

export function PlotCard({
  plot,
  metrics,
}: {
  plot: Plot;
  metrics: ProfitResult;
}) {
  return (
    <Link
      href={`/plots/${plot.id}`}
      className="block cursor-pointer rounded-md border border-border bg-card p-4 transition-colors duration-200 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold md:text-lg">{plot.plotName}</h3>
        <StatusBadge status={plot.status} />
      </div>
      <p className="mt-1 text-[13px] text-muted-foreground">
        {plot.cropType} · {formatAcres(toNumber(plot.acreage))} ·{" "}
        {plotStatusLabels[plot.status].toLowerCase()}
      </p>
      <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
        <div>
          <dt className="text-[12px] text-muted-foreground">Cost</dt>
          <dd className="font-mono tabular-nums">{formatGhs(metrics.totalCost)}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-muted-foreground">Revenue</dt>
          <dd className="font-mono tabular-nums">
            {formatGhs(metrics.totalRevenue)}
          </dd>
        </div>
        <div>
          <dt className="text-[12px] text-muted-foreground">Margin</dt>
          <dd className="font-mono tabular-nums">
            {formatPct(metrics.profitMarginPct)}
          </dd>
        </div>
      </dl>
    </Link>
  );
}
